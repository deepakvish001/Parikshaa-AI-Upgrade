In the computer lab of Kendriya Vidyalaya, Fernandes sir keeps the **Padhai** learning app up to date on 40 old tablets. Every app version is written like `1.10.3`: whole numbers called **parts**, joined by dots. Before he installs a file, he must know which of two versions is **newer**.

Two versions are compared **part by part, from the left**, and each part is read as a **number**:

- compare the first parts; if they differ, the bigger number is the newer version;
- if they are equal, compare the second parts, and so on;
- if one version runs out of parts, every **missing part counts as 0**.

So `1.10` is newer than `1.9`, because the second parts are 10 and 9, and 10 is bigger. `2.0` and `2` are the **same** version, because the missing second part of `2` counts as 0. Leading zeros do not change a number: `1.01` and `1.1` are the same.

You get `t` pairs of versions. **For each pair `a b`, print `FIRST` if `a` is newer, `SECOND` if `b` is newer, or `SAME`.**

Write the function `compareVersions(a, b)`. It returns `1` if `a` is newer, `-1` if `b` is newer and `0` if they are the same. The program around it reads the pairs and prints the word.

Do not compare the versions as plain strings: in dictionary order `1.10` comes before `1.9`, which is the wrong answer here. Read each part with the digits, as in `x = x * 10 + (c - '0')`.
