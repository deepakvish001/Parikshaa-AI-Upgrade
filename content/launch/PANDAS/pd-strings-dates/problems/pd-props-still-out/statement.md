Find the film set props that are still out, after cleaning carelessly typed codes.

A prop's **standard code** is its department in capital letters, `-`, and its number written with **4 digits**: `CAM-0007`. Typed codes may use small letters, drop leading zeros, and put spaces before or after the code and around the `-`. So `  cam - 7 ` is the same prop code.

`issued` holds the codes given out and `returned` the codes brought back, one entry for each piece. Many pieces can share one code. A code is **still out** as many times as it was issued minus the times it was returned. If that is zero or less, it is not out.

**Write the function `still_out(issued, returned)`.** It gets two lists of typed codes and **returns a list of pairs** `(standard code, pieces out)` for the codes still out, sorted by standard code as text.

The program around the function reads the cases and prints the answers.
