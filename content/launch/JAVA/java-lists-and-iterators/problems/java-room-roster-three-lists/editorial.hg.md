## Samasya

**Ek array se kaunsi teen lists ban sakti hain, aur wo kaise chalti hain?**

```text
Input       Output
2 4         refused
amit ravi   refused
Y om        ok
N 1 om      amit ravi
D 1 om      amit ravi
S           amit ravi
            om ravi
```

Notice naya naam aur nayi value dono mana karta hai. Draft aam list hai, to bed 1 wahan `om` ban jaata hai, aur kahin nahi.

## Samasya samjho

- Teeno lists kisi operation se pehle ek hi baar banti hain.
- `W` sirf array badalta hai; asli baat ye hai ki uske baad har list kya dikhati hai.
- `refused` ka matlab `UnsupportedOperationException`.

> **Note:** "main badal nahi sakta" aur "kabhi badalti nahi" ek baat nahi hai.

## Hal tak pahuncho

### Example 1: lists banne ke baad ek write

Array `a b` hai. `W 1 z` ke baad array `z b` hai. Board view hai, to `z b` dikhata hai. `List.of` se bane notice ne naam copy kiye the, to wo ab bhi `a b` dikhata hai. Draft ne bhi copy kiye the, `a b`. Ab board par `B 2 y` se array `z y` ban jaata hai.

**Kyun ye example?** ek write se view aur copy ka farak pata chal jaata hai.

### Brute force

Tum apne arrays rakh kar har write ke baad haath se copy kar sakte the, par lists sirf ek baar di jaati hain, to baad mein copy ka mauka nahi. List ko khud sahi chalna hoga.

### Optimal

`Arrays.asList(beds)` array par lipti hai: `get` aur `set` seedhe array mein jaate hain, aur `add` exception deta hai. `List.of(beds)` elements ko immutable list mein copy karta hai, to `set` aur `add` dono exception dete hain aur baad ke writes nahi dikhte. `new ArrayList<>(Arrays.asList(beds))` naamon ko aam list mein copy karta hai jo badh sakti hai.

## Code likho

Input padho, `window` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: notice ke liye `Collections.unmodifiableList` use karna; wo tumhare badlaav rokta hai par array ke badlaav phir bhi dikhata hai.

**View, jami hui copy aur azaad copy teen alag lists hain.**
