**C++.** `sort(first, last)` range `[first, last)` ko sort karta hai: `first` shaamil hai aur `last` nahi. Poore vector ke liye ye `sort(v.begin(), v.end())` hai; saade array `int a[n]` ke liye `sort(a, a + n)`. Default kram ascending hai, `<` se.

- **Descending:** `sort(v.begin(), v.end(), greater<int>())`, ya ulte view ko sort karo: `sort(v.rbegin(), v.rend())`.
- **Data ka ek hissa:** `sort(v.begin() + l, v.begin() + r)` sirf positions l se r − 1 tak sort karta hai.
- **Strings** character code se akshar-dar-akshar tulna karti hain, isliye har capital letter har small letter se pehle aata hai: "Zoe" < "apple".

`sort` ek **introsort** hai: ek quicksort jo bahut gehra jaane par heap sort par chala jaata hai. Isliye sabse buri input par bhi ye O(n log n) hai. Ye **stable nahi** hai: barabar items kisi bhi kram me nikal sakte hain.

**Java.** `Arrays.sort(a)` poora array sort karta hai, `Arrays.sort(a, from, to)` `[from, to)` ko, aur `Collections.sort(list)` ya `list.sort(null)` ek `List` ko. Algorithm type par nirbhar hai:

| Kya sort karte ho | Algorithm | Stable? | Comparator chalega? |
|---|---|---|---|
| `int[]`, `long[]`, `double[]` | dual-pivot quicksort | nahi (aur isse farq nahi padta) | nahi |
| `Integer[]`, `String[]`, koi bhi object array | TimSort (merge par bana) | haan | haan |
| `Collections.sort` / `list.sort` se `List` | TimSort (merge par bana) | haan | haan |

Primitive array ka **na descending sort hai, na comparator**. Use sort karke ulta karo, ya boxed array lo: `Arrays.sort(boxed, Collections.reverseOrder())`.

**Hal kiya udaharan 1: ascending, descending aur ek range.** 6 marks pehle upar ki taraf, phir neeche ki taraf sort hote hain. Doosre array ki sirf positions 2, 3 aur 4 sort hoti hain: 7, 1, 8 ban jaata hai 1, 7, 8. Aakhir me 4 words dikhate hain ki "Zoe" "apple" se pehle hai.

> **Note:** Kharch O(n log n) **comparisons** hai. 2 strings ki ek comparison L characters tak padh sakti hai, to length L ki n strings sort karna O(L · n log n) hai.
