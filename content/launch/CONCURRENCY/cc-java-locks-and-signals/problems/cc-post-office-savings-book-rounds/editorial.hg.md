## Samasya

**Jab do clerks aur ek auditor ek hi book par ek saath kaam karein, to chhote bank ko safe kaise banao?**

```text
Input              Output
3 2                ok ok
100 40 0           yes ok
D 1 50 | D 2 10    book: 80 55 70
T 1 3 70 | D 2 5
```

Round 1 mein deposits alag accounts mein jaate hain, isliye ek doosre ko nahi chhedte. Round 2 mein account 1 mein 150 hai, jo 70 ke transfer ke liye kaafi hai.

## Samasya samjho

- Jab doosri request shuru hoti hai, pehli apne kaam ke beech mein hoti hai.
- Transfer do writes karta hai; unke beech book mein paisa kam dikhta hai.
- Mana kiya gaya transfer kuch nahi badalta.

> **Note:** lock poori book ko bachata hai, kisi ek method ko nahi.

## Hal tak pahuncho

### Example 1: ek account se do nikasi

Account 1 mein 80 hai aur do clerks 50 bhejte hain (har ek). Bina lock ke dono 80 padhte hain, dono yes bolte hain, aur 80 wale account se 100 nikal jaata hai. Ek lock ho to doosra clerk rukta hai, phir 30 padhta hai aur no bolta hai.

**Kyun ye example?** check aur write alag nahi hone chahiye.

### Brute force

Poore din ek waqt par ek request chalana sahi hai, par ye vaada class ko khud dena hai, call karne walon ko nahi. Sirf writes par lock kaafi nahi, kyunki faisla purani reading par hua tha.

### Optimal

Teeno methods par `synchronized` lagao. Phir teeno ek hi object lock karte hain, to ek waqt par ek hi chalta hai. Transfer balance padhta hai, faisla karta hai aur dono writes usi ek lock ke andar karta hai. Audit transfer se pehle ya baad mein hi shuru ho sakta hai, beech mein nahi. Har request mein zyada se zyada `n` reads lagte hain.

## Code likho

Ek `PostBank` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) a request hai aur extra space O(1) hai.

Aam galti: `audit` ko bina lock chhod dena kyunki wo kuch badalta nahi. Padhne wale ko bhi lock chahiye, warna use aadha change dikhta hai.

**Data tabhi safe hai jab use chhoone wala har method wahi lock le.**
