## Problem

**Keep bad rows aside, take their mended cells, and never let an old row overwrite a newer record.**

```text
Input
1
[{"file": 1, "rows": [{"row": 2, "cells": {"id": "S1", "class": "6", "age": "11"}}, {"row": 3, "cells": {"id": "S2", "class": "VI", "age": "11"}}, {"row": 4, "cells": {"id": "S3", "class": "V", "age": "10"}}]}, {"fixes": [{"hold": "1-3", "cells": {"class": "6"}}, {"hold": "1-9", "cells": {"class": "6"}}]}, {"file": 2, "rows": [{"row": 2, "cells": {"id": "S3", "class": "6", "age": "11"}}]}, {"fixes": [{"hold": "1-4", "cells": {"class": "5"}}, {"hold": "1-3", "cells": {"class": "6"}}]}]

Output
{"report": {"children": {"S1": {"age": "11", "class": "6", "id": "S1"}, "S2": {"age": "11", "class": "6", "id": "S2"}, "S3": {"age": "11", "class": "6", "id": "S3"}}, "waiting": {}}, "steps": [["1-3", "1-4"], [["1-3", "loaded", []], ["1-9", "unknown", []]], [], [["1-4", "replaced", []], ["1-3", "done", []]]]}
```

File 1 leaves two rows waiting. One is mended and loaded. The other is overtaken by file 2, so its mend comes too late. A repeated mend is answered with `done` and does no harm.

## Understand The Problem

- A name stays known for ever, because the same mend can be sent twice.
- A mend may be half of the work, and that half is kept.
- A mended row is as old as the file it came from, not as new as the day of its mending.

> **Note:** Send the result list back to the school. `replaced` means "we have something newer from you", and it saves a phone call.

## Coming Up With The Solution

### Example 1: a row without an ID

Row `1-4` has no ID, so when file 2 brings `S3` nobody sees that they are one child. A mend then gives `1-4` the ID `S3`. The check is happy. But the record of `S3` says file 2, the row says file 1, and 2 is later. The row is answered with `replaced`.

**Why this example?** Here only the file number on the record saves the newer class.

### Brute force

Write every load and every row kept aside into two diaries and search them from the top each time. It is easy to believe, but each fix reads the whole history.

### Optimal

One dict from name to row with its state, one dict from child to record with its file number. When a file comes, first close the waiting rows it overtakes, then load or keep aside. For a fix ask: known, waiting, good, not older. Write only at the end.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a file with w rows waiting, O(1) for a fix and the extra space is O(r) for r rows kept aside and records.

Common mistake: Using the time of mending as the age of the row. Then the latest answer wins, and the latest answer is often about the oldest file.

**A mended row must pass the check again, and must still be the newest thing you know.**
