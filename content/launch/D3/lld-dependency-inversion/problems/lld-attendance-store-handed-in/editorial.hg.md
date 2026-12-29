## Samasya

**Attendance app ko kisi bhi diye hue store par chalne do.**

```text
Input              Output
7                  yes
open gate memory   no
mark gate 1 3      yes
mark gate 1 3      2
mark gate 1 1      2 4
present gate 1     0
absent gate 1 4
present gate 2
```

Roll 3 ek baar save hota hai aur doosri baar mana. Rolls 1 aur 3 present hain, to 4 mein se 2 aur 4 baaki hain, aur din 2 khaali hai.

## Samasya samjho

- Kise mark karna hai ye app tay karti hai. Store sirf rows rakhta hai.
- `rolls(day)` kisi bhi kram mein aata hai, isliye `absent` us kram par bharosa na kare.
- Doosri app aur scanner bhi likhte hain, isliye app ke andar rakhi copy purani ho jaati hai.

> **Note:** Pehle niyam storage ke ek tareeke par tike the. Ab niyam aur store dono ek chhote interface par tike hain. Yahi dependency inversion hai.

## Hal tak pahuncho

### Example 1: library ka darwaza aur library ki desk

Dono apps ek store par hain. Darwaza din 4 ko roll 8 mark karta hai. Desk bhi din 4 ko roll 8 mark karti hai aur false paati hai, kyunki wo usi store se poochti hai. Ab dono 1 present batate hain.

**Kyun ye example?** Do apps ke beech kuch bheja nahi gaya, sirf store ek tha.

### Brute force

Rows ko app ke field mein hi rehne do. Akeli har app sahi hai, par do apps ek doosre ki rows kabhi nahi dekhti, aur naye store ke liye app phir se likhni padti hai.

### Optimal

Store constructor mein lo aur use hi eklauta field banao. `mark` pehle `has` aur phir `save` bulata hai, baaki do `rolls` padhte hain. App kisi store class ka naam nahi leti, isliye `BookStore` chalta hai jabki tumne uska code dekha hi nahi.

```text
  AttendanceApp ----------> «interface»
  mark, present, absent     AttendanceStore
                            save, has, rolls
                              ^          ^
                              |          |
                         MemoryStore  BookStore (the program's)
```

## Code likho

Ek `AttendanceApp` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + size) for a question hai aur extra space O(r) hai.

Aam galti: Store ko parameter mein lena aur phir bhi andar `new MemoryStore()` likhna. Signature sahi dikhta hai, par app aise store se baat karti rehti hai jahan koi aur pahunch nahi sakta.

**Class ko jo chahiye wo maange, khud na banaye.**
