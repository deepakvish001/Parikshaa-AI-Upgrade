## Samasya

**Sirf wo notices rakho jinke baad unse strictly bada koi nahi.**

```text
Input         Output
6             9 7 7 2
5 9 4 7 7 2
```

5, 9, 4, 7, 7, 2 me notice 5, 9 ki wajah se jaata hai, aur 4, 7 ki wajah se. Dono saat bachte hain, kyunki unke baad koi bada nahi.

## Samasya samjho

- "Baad" matlab aage kahin bhi, sirf agla notice nahi.
- Baad me barabar notice kuch nahi hataata.
- Sabse naya notice hamesha bachta hai.

> **Note:** Jawab kabhi khaali nahi hota, aur wo bade se chhote ki taraf padhta hai, barabar padosi ho sakte hain.

## Hal tak pahuncho

### Example 1: aakhir ke paas ek badi value

4, 6, 1, 8, 3 lo. Ulta karne par 3, 8, 1, 6, 4 hai. 3 rakho, best 3. 8 rakho, best 8. Values 1, 6 aur 4, 8 se chhoti hain, to unlink hoti hain. List 3, 8 hai, aur wapas ulta karne par 8, 3.

**Kyun ye example?** 8 apne baayein door tak ke notices hataata hai, jo sirf padosi check karne se chhoot jaata.

### Brute force

Har notice ke liye baad ka har notice check karo. Agar kuch hatta hi nahi, to 100000 notices par ye lagbhag 5 billion checks hain.

### Optimal

Naye sire se niyam aasaan hai: notice tab bachta hai jab wo ab tak dekhi sabse badi value ke barabar ya badi ho. Singly linked list ko ulta nahi chala sakte, par reverse kar sakte hain. To reverse karo, running maximum ke saath ek baar chalo, har chhote node ko pichhle rakhe node se aage wale node tak jod kar unlink karo, aur dobara reverse karo. Ye teen passes aur bas kuch variables hain.

## Code likho

Input padho, `dropOutdone` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-board-outdone-n-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `>=` ki jagah `>` likhna, jisse barabar notices hat jaate hain. Sirf agle notice se compare karna bhi galat hai. Doosra reverse bhoolna bhi.

**List ulti karte hi baad wali shart pehle wali shart ban jaati hai.**
