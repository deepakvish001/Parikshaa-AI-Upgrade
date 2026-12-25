## Samasya

**Har jagah ke total visits nikaalo, un jagahon ke bhi jo use apne andar rakhti hain.**

```text
Input             Output
3                 10 books
2 books           3 books.english
5 books.hindi     5 books.hindi
3 books.english
```

Pehli line `books` ko 2 deti hai. Doosri `books.hindi` aur `books` ko 5 deti hai. Teesri `books.english` aur `books` ko 3 deti hai. To `books` ke 10 hain.

## Samasya samjho

- Prefix tabhi gina jaata hai jab wo dot se theek pehle ya naam ke aakhir par khatam ho.
- `art` ke andar `artificial` nahi hai, chahe letters milte hon.
- Jis jagah ki apni koi line nahi, wo bhi print hoti hai agar uske andar kuch hai.

> **Note:** Totals 2·10^10 tak ja sakte hain, isliye 32-bit integer kaafi nahi.

## Hal tak pahuncho

### Example 1: do racks aur ek repeat hua naam

Lines hain `4 sci.bio`, `1 sci` aur `2 sci.bio`. Pehli ke baad `sci` 4 hai aur `sci.bio` 4. Doosri se `sci` 5 ho jaata hai. Teesri se `sci` 7 aur `sci.bio` 6.

**Kyun ye example?** Isme ek naam repeat hota hai aur ek parent ki apni line bhi hai, yahi do jagah hain jahan add ki jagah set karna galat padta hai.

### Brute force

Saari jagahen ikattha karo. Har jagah ke liye har line dobara padho aur wo lines jodo jo wahi jagah hain ya us jagah aur ek dot se shuru hoti hain. Karib 30000 jagahon aur 2000 lines par ye 6 crore string comparisons hain, zaroorat se kaafi zyada kaam.

### Optimal

Har line ko pata hai ki wo kin jagahon par asar karti hai: dots par uske prefixes. 30 characters ke naam me aise zyada se zyada 15 hote hain. Har prefix me visits ek hash map me jodo, phir keys sort karke print karo. Har line ek hi baar padhi jaati hai.

## Code likho

Input padho, `visitTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-shelf-visit-to-run]]

Time complexity O(n · L + P · L · log P), L is the name length hai aur extra space O(P · L) hai.

Aam galti: poore naam ke liye `total[name] = visits` likhna. Parent ke roop me pehle se jude visits gayab ho jaate hain.

**Jab ek record kai levels ke liye gina jaaye, to padhte hi use har prefix me jod do.**
