## Samasya

**Diye gaye temperature, diye gaye cut aur ek diye gaye draw se scores mein se agla word chuno.**

```text
Input       Output
2           3 0.731059
4 2 1 0.5   3 1.000000
2 1 0 3
4 2 0 0.5
2 1 0 3
```

Cut ke baad sirf words 0 aur 3 bachte hain. Scores 2 aur 3 se unke chances 0.268941 aur 0.731059 hain, aur draw 0.5 word 3 par paar hota hai.

## Samasya samjho

- Chances cut ke baad bante hain, isliye rakhe hue words ka jod 1 hai.
- Chalna word numbers ke kram mein hai, chance ke size ke kram mein nahi.
- Temperature 0 ka apna alag niyam hai; usse divide nahi kar sakte.

> **Note:** Kam temperature par sabse achha word lagbhag hamesha jeetta hai, zyada temperature par rakhe hue words lagbhag barabar ho jaate hain.

## Hal tak pahuncho

### Example 1: teen words

Scores 0, 2, 1, `k = 2`, temperature 1 aur draw 0.8. Words 1 aur 2 bachte hain. Sabse bada ghatane par 0 aur -1 milte hain, isliye weights 1 aur 0.367879 hain aur chances 0.731059 aur 0.268941. Running sums 0.731059 aur 1 hain. Draw 0.8 word 2 par paar hota hai.

**Kyun ye example?** Yahan kam chance wala word jeetta hai, jo dikhata hai ki faisla draw karta hai, sabse bada chance nahi.

### Brute force

Score aur number ke jode sort karo, phir loop mein ek ek chance jodo. Jawab wahi hai, par har likhe word ke liye 50,000 words par Python loop dheema hai.

### Optimal

0 se 1 tak ki ek patti socho jo chances jitne chaude tukdon mein kati hai. Draw kisi ek tukde mein girta hai. Isliye: ghatte score par stable sort cut par sahi words rakhta hai, rakhe hue numbers ko sort karne se kram laut aata hai, aur sabse bada score ghatane se har exponent 0 ya kam rehta hai. Running sums tukdon ke daayein sire hain, aur binary search `u` se bada pehla sira dhoond leti hai.

## Code likho

Input padho, `next_word` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: 1000 ke score par `exp` chalana. Wo infinity ban jaata hai, infinity bata infinity `nan` hai, aur `nan` se koi comparison kabhi sach nahi hota.

**Kaato, ghatao, exp lo, divide karo, phir draw ko patti par girne do.**
