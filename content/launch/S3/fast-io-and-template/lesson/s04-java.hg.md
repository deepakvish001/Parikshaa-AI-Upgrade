**Padhna.** `BufferedReader` input bade blocks me padhta hai aur har `readLine()` par 1 line deta hai. `StringTokenizer` line ko spaces par kaatta hai, bina regular expressions ke. Dono milkar `Scanner` ki jagah lete hain:

```java
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
StringTokenizer st = new StringTokenizer(br.readLine());
int n = Integer.parseInt(st.nextToken());
```

Jab numbers kai lines me phaile hon, to khaali hone par tokenizer dobara bharo: `while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());`. "C++ fast I/O" wala program yahi karta hai. Sabse bade inputs ke liye `DataInputStream` **byte reader** har number ek-ek digit se banata hai aur koi `String` banata hi nahi. Ye sirf numbers padhta hai, lines nahi; neeche wala program yahi use karta hai.

**Likhna.** Output ko ek baar lapeto: `PrintWriter out = new PrintWriter(new BufferedOutputStream(System.out));`. Ab `out.println(x)` sirf memory ke buffers me likhta hai. Bilkul aakhir me `out.flush()` bulao, ya `out.close()`, jo flush bhi karta hai.

**Khaali-output wala bug.** Wo call bhool jao to buffer kabhi bheja hi nahi jaata:

```java
PrintWriter out = new PrintWriter(new BufferedOutputStream(System.out));
for (int i = 1; i <= 3; i++) out.println(i * i);
// out.flush() is missing
```

Hamari machine par isne 0 bytes chhape, aur sahi logic par judge Wrong Answer bolta hai. Bada output aur bura hai: bhare blocks nikal jaate hain aur aakhri hissa kho jaata hai. 10000 lines (48894 bytes) sirf 32768 bytes ban kar nikli, ek line ke beech me kati hui.

> **Note:** `System.out.println` ko `out.println` ke saath mat milao. Unke buffers alag hain, to lines galat order me nikalti hain.
