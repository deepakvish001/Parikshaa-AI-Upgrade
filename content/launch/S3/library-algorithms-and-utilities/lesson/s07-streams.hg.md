Java stream ek loop ko 1 expression me likhta hai: `IntStream.range(0, n)` 0 se n − 1 deta hai, `Arrays.stream(a).sum()` ek `int[]` jodta hai, `list.stream().filter(x -> x > 3).count()` ginta hai. Ye padhne me achhe hain aur chhote interview tasks me jachte hain.

CP me inki 3 costs hain:

- **Boxing.** `Stream<Integer>` objects rakhta hai, har ek heap par alag `Integer`. `IntStream` aur `LongStream` isse bachte hain.
- **Overhead.** Har stage ek lambda call hai, aur program ka 1st stream extra library code load karta hai.
- **Chhupa overflow.** `IntStream.sum()` `int` lautata hai aur ghoom jaata hai. `asLongStream().sum()` use karo.

Humne apni test machine par 10^7 values ke sums ka time naapa (OpenJDK 21, warm-up ke baad, kuch runs); inhe mote andaaz samjho, judge par alag honge. `int[]` par loop aur `Arrays.stream(a).sum()` dono lagbhag 5 se 10 ms le gaye, `List<Integer>` par loop lagbhag 30 ms, `list.stream().mapToLong(...)` lagbhag 50 ms, aur boxed `reduce` lagbhag 200 ms. Primitive streams theek hain; boxed wale kai guna dheeme hain.

To contest me primitive arrays par loop chalao. Interview me stream tab use karo jab wo saaf ho aur aap uski cost bata sako.

**Same sum dono tareeke se.** Dono programs 1 se 10^6 tak loop se aur 1 call se jodte hain, aur n(n + 1) / 2 se check karte hain. C++ me streams nahi; uska 1-call roop `0LL` ke saath `accumulate` hai.
