## Samasya

**Har group ke liye line ki pehli kaafi badi cab dhoondo aur uske aage ki cabs gino.**

```text
Input   Output
3 6     3 2
4 2 6   1 0
R 5     3 1
R 3     -1
J 7
L 4
R 3
R 9
```

Cab 3 pehli hai jisme 5 seats hain aur uske aage 2 cabs hain. Phir cab 1 jaati hai, baad me cab 3 dobara li jaati hai, aur 9 seats kisi me nahi.

## Samasya samjho

- Line ka kram badalta hai: istemaal hui cab peeche jaati hai.
- Cab ka number hamesha wahi rehta hai, jagah nahi.
- `-1` ka matlab hai ki line ki koi cab kaafi badi nahi.

> **Note:** Cab ko peeche le jaana mehenga lagta hai, par aur kisi ko hilana nahi padta.

## Hal tak pahuncho

### Example 1: do chhoti cabs aur ek badi

Seats 2, 8, 3 wali cabs lo. 3 ka group cab 2 leta hai, aage 1 cab, aur line 1, 3, 2 ho jaati hai. Ab 3 ka group cab 3 leta hai, aage 1 cab.

**Kyun ye example?** Dikhata hai ki line hilne ke baad wahi request doosri cab de sakti hai.

### Brute force

List rakho, aage se scan karo aur cab ko end par le jao. 150000 cabs aur 70000 groups me ye billions of steps le sakta hai.

### Optimal

Kisi ko shift mat karo. Lautne wali cab ko saari istemaal jagahon ke baad nayi jagah milti hai, to kul jagah n + q se zyada nahi. Seats (khaali ke liye 0) ek segment tree me rakho jisme maximum aur cabs ka count ho. Neeche chalo: left ka maximum g ya zyada ho to left, warna left ka count jodo aur right jao.

## Code likho

Input padho, `dispatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:airport-cab-line-first-big-eno-run]]

Time complexity O((n + q) · log(n + q)) hai aur extra space O(n + q) hai.

Aam galti: Jagah ke index ko aage ki cabs ki ginti maan lena. Khaali jagah cab nahi hoti.

**Items sirf hat-te hain ya end par jaate hain, to list hilane ke bajaye nayi positions do.**
