**Task: residues of big numbers.** You get q numbers, each between -10^18 and 10^18, and a modulus m up to 10^18. Print each number's residue in the range 0 to m - 1, then the residue of their total.

The starter prints `a % m`, so every negative number gives a negative line. Make each residue land in 0 to m - 1. Then keep the total reduced after each step, since adding q raw values of 10^18 overflows 64 bits. Check that your middle steps stay below 2 · 10^18, which fits in `long long` and `long`.
