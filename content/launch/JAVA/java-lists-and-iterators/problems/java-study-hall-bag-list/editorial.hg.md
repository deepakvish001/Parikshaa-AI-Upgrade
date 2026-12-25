## Samasya

**Integers ki list se value se aur position se kaise hatate hain?**

```text
Input   Output
6       yes
A 7     5
A 1     no
A 5     7
D 1
W 2
D 9
```

Room `1` list mein `7` ke baad hai, to `cancel` use hata deta hai. Phir position 2 par `5` hai jo dhul jaata hai. Room `9` hai hi nahi, to jawab `no`, aur sirf `7` bachta hai.

## Samasya samjho

- `D` room number deta hai, yaani value.
- `W` position deta hai, ginti 1 se.
- Har baar sirf ek entry hatti hai.

> **Note:** compiler call par likhe type se method chunta hai.

## Hal tak pahuncho

### Example 1: room number jo index jaisa dikhta hai

List `5 6 0` hai. `D 0` ko value `0` hatani hai, yaani `5 6`. `int room` ke saath `bags.remove(room)` likhoge to index 0 wala `5` hat jayega aur `6 0` bachega. `bags.remove(Integer.valueOf(room))` value dhoondta hai aur `true` deta hai.

**Kyun ye example?** dono version compile hote hain aur chalte hain, galti sirf output mein dikhti hai.

### Brute force

List par ghoom kar chahiye wala index dhoondo, phir uske bina nayi list banao. Ye sahi hai aur 3000 operations ke liye theek, par wahi kaam dobara karta hai jo list pehle se karti hai.

### Optimal

`List<Integer>` mein `remove(int index)` hai, jo hataya number lautata hai, aur `remove(Object o)`, jo pehla barabar element hatata hai aur `boolean` deta hai. Jab `int` lene wala method fit hota ho, Java `int` ko `Integer` nahi banata, isliye `cancel` mein room ko khud box karo. `wash` mein pehle `place <= bags.size()` dekho, phir `remove(place - 1)`.

## Code likho

Ek `LaundryList` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: `int` ke saath `bags.remove(room)` bulana, jo chupchaap galat bag hata deta hai.

**`int` argument matlab position; `Integer` argument matlab value.**
