**Reading.** `BufferedReader` reads the input in big blocks and gives you 1 line per `readLine()`. `StringTokenizer` cuts the line at spaces, with no regular expressions. Together they replace `Scanner`:

```java
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
StringTokenizer st = new StringTokenizer(br.readLine());
int n = Integer.parseInt(st.nextToken());
```

When numbers run over several lines, refill the tokenizer when it is empty: `while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());`. The program in "Fast I/O in C++" does this. For the biggest inputs, a `DataInputStream` **byte reader** builds each number digit by digit and makes no `String` at all. It reads numbers only, not lines; the program below uses it.

**Writing.** Wrap the output once: `PrintWriter out = new PrintWriter(new BufferedOutputStream(System.out));`. Now `out.println(x)` only writes into buffers in memory. At the very end call `out.flush()`, or `out.close()`, which flushes too.

**The empty-output bug.** Forget that call and the buffer is never sent:

```java
PrintWriter out = new PrintWriter(new BufferedOutputStream(System.out));
for (int i = 1; i <= 3; i++) out.println(i * i);
// out.flush() is missing
```

On our machine this printed 0 bytes, and the judge says Wrong Answer for right logic. A big output is worse: full blocks come out and the tail is lost. 10000 lines (48894 bytes) came out as 32768 bytes, cut in the middle of a line.

> **Note:** Do not mix `System.out.println` with `out.println`. They have separate buffers, so lines come out in the wrong order.
