Har submission ko ek verdict milta hai, aur har verdict alag pehle ilaaj ki taraf ishaara karta hai.

| Verdict | Matlab | Pehla ilaaj |
|---|---|---|
| **AC** (Accepted) | Saare tests pass | Kuch nahi; phir bhi editorial padho |
| **WA** (Wrong Answer) | Kisi test par galat output | Statement dobara padho; reset, overflow, n = 1 jaancho |
| **TLE** (Time Limit Exceeded) | Bahut dheema | Total cost limits se milaao; har test me O(MAX) kaam ya dheema I/O dhoondho |
| **MLE** (Memory Limit Exceeded) | Bahut zyaada memory | Bytes gino: 10^7 `long long` values 80 MB hain |
| **RE** (Runtime Error) | Program crash hua | Index range ke bahar (arrays constraints se rakho), 0 se bhaag, gehri recursion |
| **CE** (Compilation Error) | Compile nahi hua | Language version jaancho; Java me aksar `public class Main` chahiye |
| **ILE** (Idleness Limit Exceeded) | Interactive: judge aapka intezaar karta raha | Har line ke baad flush: C++ `cout.flush()`, Java `System.out.flush()` |

Test 1 par WA: sample hi fail, to padhne ya chhapne par shaq karo. Baad me WA: edge case, overflow ya chhoota reset.

> **Note:** **Interactive** problem me bina flush ka output buffer me pada rehta hai. Judge ko aapka sawaal dikhta hi nahi, aur dono intezaar karte hain. Yahi ILE hai.
