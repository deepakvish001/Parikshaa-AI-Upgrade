## Samasya

**Zyada se zyada ek pot badal kar sabse bada scoop nikalo jo sab pots me fit ho, aur usse paane ka sabse sasta tareeka.**

```text
Input        Output
4            6 1
12 18 30 7
```

Pots 12, 18 aur 30 ka GCD 6 hai, jabki 7, 6 se divide nahi hota. 7 litre wale pot ko 6 litre banane ka kharch 1 hai.

## Samasya samjho

- Scoop size `g` har pot ko divide kare.
- Sirf ek pot badal sakta hai, 1 se 10^9 tak ke size me.
- Pehle `g` sabse bada karo, phir kharch sabse kam karo.

> **Note:** Kuch na badalna bhi allowed hai; wo kharch 0 wale badlaav ke roop me aa jaata hai.

## Hal tak pahuncho

### Example 1: ek pot jo sabko bigaad raha hai

Pots 10, 10 aur 19 lo. 19 ko badlo to 10 aur 10 bachte hain, isliye `g = 10`. 19 ke aas paas 10 ke multiple 10 aur 20 hain. Upar jaane ka kharch 1 hai, to jawab 10 aur kharch 1. Kisi 10 ko badlo to sirf `g = 1` milta hai.

**Kyun ye example?** Isse dikhta hai ki naya pot purane se bada bhi ho sakta hai, sirf chhota nahi.

### Brute force

Har pot ke liye baaki sab pots ka GCD dobara nikalo. 100000 pots par ye lagbhag 10 billion GCD steps hain, bahut slow.

### Optimal

Maan lo pot i badla jaata hai. Baaki pots wahi rehte hain, to `g` un sabko divide karta hai aur unke GCD, use G kaho, se bada nahi ho sakta. G tak pahunch bhi sakte hain, kyunki naya pot G ka koi bhi multiple ho sakta hai. To is i ke liye best G hai. Baaki sabka GCD jaldi paane ko i se pehle wale pots ka aur i ke baad wale pots ka GCD rakho, aur dono jodo. Kharch ke liye G ka `a[i]` ke sabse paas wala multiple ya to theek neeche hai ya theek upar. Neeche wala tabhi lo jab wo kam se kam 1 ho, aur upar wala tabhi jab wo zyada se zyada 10^9 ho. Sabse bade G wala, phir sabse kam kharch wala jodaa rakho.

## Code likho

Input padho, `bestScoop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-scoop-resize-one-po-run]]

Time complexity O(n log V) hai aur extra space O(n) hai.

Aam galti: kharch ko `a[i] % g` maan lena. Wo sirf neeche jaata hai, aur 0 litre ka pot bhi bana sakta hai.

**"Ek ko chhod kar sab" ke liye prefix aur suffix ke jawab jodo.**
