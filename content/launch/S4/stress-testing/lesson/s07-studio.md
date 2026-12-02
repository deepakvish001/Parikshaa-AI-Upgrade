**Parikshaa Studio does not have a stress mode yet. It is planned.** When it ships, you will give Studio 3 pieces: your solution, a brute force and a generator. Studio will run them in the browser on many small tests, each made from a seed, and show the first test where the 2 outputs differ, with its seed and its input, so you can open it and run it again.

Until then, the way that works is the local way from this lesson:

- **The 3 files and the shell loop:** `gen`, `brute` and `fast`, compiled once, and `stress.sh` running them with seeds 1, 2, 3, ... on your own computer. This is the closest to what the judge does, because each program reads stdin and writes stdout.
- **The loop inside 1 file:** C++ with the loop under `#ifdef LOCAL`, compiled with `-DLOCAL`; Java with `brute` and `fast` as methods of `Main`, started as `java Main stress`.

The 1-file loop needs no shell, so it also suits a computer where the script is awkward to run. The runnable programs in this lesson are of that kind: their `main` runs the loop and prints the result, and you can press Run on them here. Before you submit such a file, make sure the judge part reads the input and prints only the answer.

> **Note:** Whichever way you run it, keep the generator, the brute and the loop in a folder of their own after the contest. In S9 you will make them into a template that is ready in 1 minute.
