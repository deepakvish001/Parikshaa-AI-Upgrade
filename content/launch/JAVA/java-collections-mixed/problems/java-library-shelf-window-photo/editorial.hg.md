## Samasya

**Ek list jo shelf ke saath chale aur doosri jo kabhi na hile, ye kaise doge?**

```text
Input          Output
7              2 globe
add atlas      1 -
photo          yes
add globe      1 atlas
now 2
old 1 2
remove atlas
old 1 1
```

Window `globe` aane ke baad padhi gayi, isliye usme do titles hain. Photo 1 usse pehle li gayi thi, isliye usme ek hi title hai, `atlas` hatne ke baad bhi.

## Samasya samjho

- `window()` ek hi baar call hota hai, isliye jo wo deta hai use poore run mein sahi chalna hai.
- Dono lists mein koi add karne ki koshish kare to exception aani chahiye.

> **Note:** Read-only ka matlab na badalne wala nahi hota.

## Hal tak pahuncho

### Example 1: ek book jaati hai

Shelf par `pen` aur `ink` rakho aur photo lo. Window aur photo dono mein `pen, ink` hai. Ab `pen` hatao. Window mein `ink` dikhta hai, kyunki wo shelf ki apni list mein jhaankti hai. Photo mein abhi bhi `pen, ink` hai, kyunki uska apna storage hai. Dono mein se kisi ke through add karo to exception aati hai.

**Kyun ye example?** dono lists shuru mein barabar thi aur ek badlav ke baad alag ho gayi.

### Brute force

Window ke liye alag list rakho aur har add aur remove uspar bhi dohrao. Chalta hai, par storage aur code dono double, aur jo method doosri list bhoola wahan window jhooth bolti hai.

### Optimal

`Collections.unmodifiableList(books)` ek chhota wrapper banata hai. Padhna seedha `books` tak jaata hai, likhna exception deta hai. Ye O(1) mein banta hai aur apne aap up to date rehta hai. `List.copyOf(books)` elements ko nayi unchangeable list mein copy karta hai, ek baar O(n) lagta hai aur phir wo azaad hai. Jinhe aaj dekhna hai unhe wrapper do, jinhe purana yaad rakhna hai unhe copy.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(q * n) hai.

Aam galti: `photo()` se wrapper de dena, phir purani photos shelf ke saath badalti hain.

**View dekhta hai, copy yaad rakhti hai.**
