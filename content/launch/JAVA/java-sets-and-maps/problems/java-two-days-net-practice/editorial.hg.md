## Samasya

**Do attendance sets ke baare mein teen sawaalon ke jawab sets ko bigaade bina kaise do?**

```text
Input             Output
3 virat asha om   1 om
2 om jai          2 asha virat
                  3 asha jai virat
                  3 asha om virat
                  2 jai om
```

Sirf om common naam hai. Monday se Tuesday nikaalne par asha aur virat bachte hain, aur jai jodne par ek baar aane wale players milte hain. Dono din bina badle print hote hain.

## Samasya samjho

- Ek din mein dohraya naam ek hi baar gina jaata hai.
- `onlyFirst(a, b)` is par nirbhar hai ki pehla set kaunsa hai.
- Diye gaye sets ant mein print hote hain, to unme koi bhi badlav dikh jaata hai.

> **Note:** `retainAll` aur `removeAll` usi set ko badalte hain jis par call hue, argument ko sirf padhte hain.

## Hal tak pahuncho

### Example 1: chhoti squad

Monday {kiran, dev} ho aur Tuesday {dev, sia}. `both` Monday ki copy banakar Tuesday retain karta hai: {dev}. `onlyFirst` Monday ki copy se Tuesday remove karta hai: {kiran}. Wahi call ulti karo to {sia}, isliye `onlyOnce` {kiran, sia} hai. Monday aur Tuesday mein ab bhi do do naam hain.

**Kyun ye example?** isme har method ek baar lagta hai aur dikhta hai ki originals poore rehte hain.

### Brute force

Lists rakho aur har naam ke liye doosri list mein dhoondho. Har din 20000 naam hon to 400000000 tak comparisons ho sakte hain.

### Optimal

Har jawab `new HashSet<>(a)` se bani copy se shuru karo. `retainAll(b)` wo sab nikaal deta hai jo `b` mein nahi, to common players bachte hain. `removeAll(b)` wo sab nikaalta hai jo `b` mein hai, to sirf `a` wale bachte hain. `onlyOnce` ke liye `onlyFirst(a, b)` lo aur `onlyFirst(b, a)` ke players `addAll` karo. Har step lagbhag sizes ke hisaab se linear hai.

## Code likho

Ek `Attendance` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + t) on average, plus sorting for printing hai aur extra space O(m + t) hai.

Aam galti: `Set<String> result = a` likh kar `retainAll` call karna; ye copy nahi, Monday ke set ka bas doosra naam hai.

**Pehle copy, phir `retainAll` ya `removeAll` se copy ko kaato.**
