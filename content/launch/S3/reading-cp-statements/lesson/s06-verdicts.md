Every submission gets a verdict, and each verdict points to a different first fix.

| Verdict | Meaning | First fix |
|---|---|---|
| **AC** (Accepted) | All tests passed | None; still read the editorial |
| **WA** (Wrong Answer) | Wrong output on some test | Reread the statement; check resets, overflow, n = 1 |
| **TLE** (Time Limit Exceeded) | Too slow | Compare the total cost with the limits; look for O(MAX) work per test or slow I/O |
| **MLE** (Memory Limit Exceeded) | Too much memory | Count bytes: 10^7 `long long` values are 80 MB |
| **RE** (Runtime Error) | The program crashed | Index out of range (size arrays by the constraints), division by 0, deep recursion |
| **CE** (Compilation Error) | Did not compile | Check the language version; Java usually needs `public class Main` |
| **ILE** (Idleness Limit Exceeded) | Interactive: the judge waited for you | Flush after every line: C++ `cout.flush()`, Java `System.out.flush()` |

WA on test 1: the sample fails, so suspect reading or printing. WA later: an edge case, overflow or a missing reset.

> **Note:** In an **interactive** problem, unflushed output stays in a buffer. The judge never sees your question, and both sides wait. That is the ILE.
