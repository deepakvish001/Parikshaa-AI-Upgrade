## Samasya

**Do papers ka sahi average nikalo jinke marks `uint8` ke dibbon mein rakhe hain.**

```text
Input       Output
2           140.0 75.5 50.0
3           200.0 128.0
180 71 60
100 80 40
2
200 128
200 128
```

Pehle bachche ke 180 aur 100 hain. Total 280, 255 se bada hai, isliye bade dibbe mein jodna padega; 280 ka aadha 140 hai.

## Samasya samjho

- dtype poore array ka hota hai: har number ek hi tarah ke dibbe mein hai.
- Do `uint8` arrays jodne par phir `uint8` array hi milta hai.
- Average .5 par khatm ho sakta hai, isliye result ko decimals wala dtype chahiye.

> **Note:** Photos bhi `uint8` mein rakhi jaati hain. Bina cast kiye photos ko jodna ya ghatana tasveeron ke kaam ki sabse aam chupchaap galtiyon mein se ek hai.

## Hal tak pahuncho

### Example 1: toffee ke do packet

Packets mein 170 aur 90 toffee hain. `uint8` ke dibbon mein total 260 - 256 = 4 hai, aur uska aadha 2. Cast karne ke baad 170.0 + 90 = 260.0, aur uska aadha 130 hai.

**Kyun ye example?** 170 aur 90 ka average 2 saaf galat hai, isliye galti turant dikh jaati hai.

### Brute force

Numbers ek ek karke nikalo aur Python numbers ki tarah jodo, jinki koi upar ki seema nahi. Ye sahi hai, par bade arrays par Python loop dheema hai.

### Optimal

Ek array ko `float64` mein cast karo. NumPy phir dono mein se bade dtype mein jodta hai, isliye doosre array ko alag se cast nahi karna padta. Ab 2 se bhaag do: aadhe bhi bache rehte hain.

## Code likho

Input padho, `average_marks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Bane hue sum par cast lagana. Total pehle hi ghoom chuka hai, aur bada dibba sirf galat number ko rakhta hai.

**Bada dibba jodne se pehle chuno, baad mein nahi.**
