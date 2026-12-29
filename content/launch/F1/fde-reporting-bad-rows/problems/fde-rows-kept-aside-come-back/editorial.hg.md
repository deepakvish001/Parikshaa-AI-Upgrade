## Samasya

**Bad rows alag rakho, unke theek kiye cells lo, aur purani row ko naye record ke upar kabhi mat likhne do.**

```text
Input
1
[{"file": 1, "rows": [{"row": 2, "cells": {"id": "S1", "class": "6", "age": "11"}}, {"row": 3, "cells": {"id": "S2", "class": "VI", "age": "11"}}, {"row": 4, "cells": {"id": "S3", "class": "V", "age": "10"}}]}, {"fixes": [{"hold": "1-3", "cells": {"class": "6"}}, {"hold": "1-9", "cells": {"class": "6"}}]}, {"file": 2, "rows": [{"row": 2, "cells": {"id": "S3", "class": "6", "age": "11"}}]}, {"fixes": [{"hold": "1-4", "cells": {"class": "5"}}, {"hold": "1-3", "cells": {"class": "6"}}]}]

Output
{"report": {"children": {"S1": {"age": "11", "class": "6", "id": "S1"}, "S2": {"age": "11", "class": "6", "id": "S2"}, "S3": {"age": "11", "class": "6", "id": "S3"}}, "waiting": {}}, "steps": [["1-3", "1-4"], [["1-3", "loaded", []], ["1-9", "unknown", []]], [], [["1-4", "replaced", []], ["1-3", "done", []]]]}
```

File 1 do rows wait mein chhodti hai. Ek theek hokar load hoti hai. Doosri se file 2 aage nikal jaati hai, isliye uska sudhaar der se aata hai. Dohraaye hue sudhaar ka jawab `done` hai aur usse nuksaan nahi hota.

## Samasya samjho

- Naam hamesha yaad rehta hai, kyunki wahi sudhaar do baar aa sakta hai.
- Sudhaar aadha bhi ho sakta hai, aur wo aadha rakha jaata hai.
- Theek ki hui row utni hi purani hai jitni uski file, sudhaar ke din jitni nayi nahi.

> **Note:** Result ki list school ko wapas bhejo. `replaced` ka matlab hai "aapki taraf se humare paas isse nayi cheez hai", aur isse ek phone call bachti hai.

## Hal tak pahuncho

### Example 1: bina ID wali row

Row `1-4` mein ID nahi hai, isliye jab file 2 `S3` ko laati hai to kisi ko nahi dikhta ki dono ek hi bachcha hain. Phir sudhaar `1-4` ko ID `S3` deta hai. Check khush hai. Par `S3` ka record file 2 kehta hai, row file 1, aur 2 baad ki hai. Row ka jawab `replaced` hai.

**Kyun ye example?** Yahan nayi class ko sirf record par likha file number bachata hai.

### Brute force

Har load aur har alag rakhi row do diary mein likho aur har baar upar se dhoondo. Bharosa karna aasaan hai, par har fix poori history padhta hai.

### Optimal

Ek dict naam se row tak, state ke saath, aur ek dict bachche se record tak, file number ke saath. File aane par pehle wo wait karti rows band karo jinse wo aage nikal gayi, phir load karo ya alag rakho. Fix ke liye poocho: pata hai, wait mein hai, sahi hai, purani nahi. Sirf ant mein likho.

## Code likho

Ek `Desk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w) for a file with w rows waiting, O(1) for a fix hai aur extra space O(r) for r rows kept aside and records hai.

Aam galti: Sudhaar ke time ko row ki umar maan lena. Tab sabse aakhri jawab jeetta hai, aur aakhri jawab aksar sabse purani file ka hota hai.

**Theek ki hui row ko check dobara paas karna hai, aur use ab bhi sabse nayi jaankari hona hai.**
