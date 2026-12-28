## Samasya

**Ek row ke liye uska jawab do, aur har column ki sabse tang range jo uske apne sawaal saabit karte hain.**

```text
Input               Output
1                   0.600000
3 9                 20.000000 35.000000
0 35.00 1 2 0       -1000000.000000 1000000.000000
2 10.00 3 4 0       10.000000 1000000.000000
-1 0 -1 -1 0.10
-1 0 -1 -1 0.20
0 20.00 5 6 0
-1 0 -1 -1 0.90
0 50.00 7 8 0
-1 0 -1 -1 0.60
-1 0 -1 -1 0.30
28.00 41.00 12.50
```

Column 0 teen baar poocha gaya: zyada se zyada 35, 20 se upar, zyada se zyada 50. Milkar ye kehte hain 20 se upar aur zyada se zyada 35. Column 2 ka sirf neeche ka sira hai.

## Samasya samjho

- Sirf is row ke apne raaste ke sawaal gine jaate hain.
- Upar ka sira range mein hai, neeche ka nahi.
- Jo column kabhi nahi poocha gaya, uske dono khule numbers rehte hain.

> **Note:** Isi wajah se chhote tree ko samjhana aasan kaha jaata hai: poora raasta ek box ban jaata hai, aur wahi box wajah hai.

## Hal tak pahuncho

### Example 1: kam baarish wala khet

Row hai rain 30 aur heat 38. Sawaal hain: rain zyada se zyada 60, haan; heat zyada se zyada 35, nahi; rain zyada se zyada 40, haan; rain zyada se zyada 70, haan. Rain ka upar wala sira 60, phir 40 hota hai aur 40 hi rehta hai. Heat ko neeche ka sira 35 milta hai. Yaani rain zyada se zyada 40 aur heat 35 se upar.

**Kyun ye example?** Aakhri sawaal teesre se kam batata hai, aur usse range phir se chaudi nahi honi chahiye.

### Brute force

Saare sawaal likh lo, phir har column ke liye poori list ek baar padho. 200 columns aur 10,000 sawaalon par ek row ke liye bees lakh steps hain.

### Optimal

Ek hi baar chalna kaafi hai, kyunki har sawaal zyada se zyada ek column ka ek sira badalta hai. Row left jaaye to naya upar wala sira purane aur limit mein se chhota hai. Right jaaye to naya neeche wala sira purane aur limit mein se bada hai. Leaf par dono arrays taiyaar hain.

## Code likho

Input padho, `reasons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d + depth) hai aur extra space O(d) hai.

Aam galti: Nayi limit ko purani ke upar likh dena. Machine se bane tree mein ye aksar chal jaata hai, kyunki wahan baad ki limits hamesha zyada tang hoti hain, par haath se badle tree mein nahi.

**Left sirf chhat ko neeche dhakel sakta hai, right sirf farsh ko upar.**
