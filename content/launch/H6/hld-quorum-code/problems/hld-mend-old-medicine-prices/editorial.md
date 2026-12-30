## Problem

**Answer each read from its first `r` replies, and give the newest copy to every node seen with an older one.**

```text
Input            Output
8                a answer 45 v7
2                a mend 3 to 45 v7
start a          a mend 2 to 45 v7
reply a 3 5 40   b failed
reply a 1 7 45
reply a 2 6 42
start b
reply b 1 4 90
close b
```

At the second reply read `a` knows versions 5 and 7. It answers with 7 and mends node 3. Node 2 comes later with version 6 and gets version 7 at once.

## Understand The Problem

- The answer is given once. The mending goes on until the read is closed.
- The answer may be older than what a late reply shows. The shop has its price already; the nodes can still be mended.
- A read with too few replies promises nothing, so it also mends nothing.

> **Note:** Mending while reading helps only the copies that are read. A medicine nobody asks for stays old.

## Coming Up With The Solution

### Example 1: news that comes late

Take `r` 2. Node 8 replies with version 3, node 5 with version 3: the answer is version 3, nothing to mend. Node 6 replies with version 1 and is mended to 3. Node 7 replies with version 4: now nodes 5, 6 and 8 are all behind, and each gets version 4.

**Why this example?** Node 6 was mended a moment ago and is behind again. Only a table of what each node holds now shows both facts.

### Brute force

Keep the list of replies and work out everything again at each one. With 20 nodes this is still possible, but the rule hides in many comparisons.

### Optimal

For each open read keep the newest copy and a table from node to version. From reply number `r` on, one step does all: send the newest to every node below it, and write that into the table.

## Writing The Solution

Make one `Reader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) for each reply, m nodes in the read and the extra space is O(m) for each open read.

Common mistake: Throwing the read away after the answer. The nodes that reply late are often those that were ill or far away, so exactly the old copies are missed.

**The answer needs only `r` replies; the repair should listen to all of them.**
