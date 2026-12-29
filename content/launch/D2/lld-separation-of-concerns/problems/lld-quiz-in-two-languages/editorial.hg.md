## Samasya

**Faisla quiz kare aur baat presenters karein.**

```text
Input         Output
6             right, 10 points, score 10
quiz abca 2   right, 15 points, score 25
try 1 a       wrong, 1 life left
try 1 b       right, 10 points, score 35 - the end, score 35
try 1 d       the quiz is over, score 35
try 1 a
try 1 a
```

Points pehle 10 hain, phir lagataar do sahi jawab par 15, phir 0, phir dobara 10. Paanchve jawab par quiz khatam milta hai.

## Samasya samjho

- `kind`, `gained`, `score`, `lives` aur `over` facts hain, har zubaan mein wahi.
- `1 life` aur `2 lives` ka fark English grammar hai, isliye wo `EnglishPresenter` mein rehta hai.
- `again` dikhata hai ki result ek pal ki tasveer hai.

> **Note:** Purana quiz apne pichhle sentence se wo sawaal poochta tha jiska jawab ek boolean de sakta hai.

## Hal tak pahuncho

### Example 1: key cc aur ek life wala quiz

Jawab `c` se facts bante hain right, 10, score 10. English kehti hai `right, 10 points, score 10`. Jawab `a` eklauti life le leta hai, isliye facts hain wrong, 0, score 10, over. Hinglish kehti hai `galat, 0 jaan baaki - samaapt, score 10`.

**Kyun ye example?** Zubaan beech mein badalti hai, aur score phir bhi 10 hai.

### Brute force

Quiz ki copy banao aur sentences ka translation karo. Copy mein `right` wale check ko `sahi` milta hai, aur ab kisi ko 15 nahi milte. Har naya niyam do baar likhna padta hai.

### Optimal

`Quiz` numbers aur ek boolean rakhta hai, aur har jawab par naya `Result` banata hai. Presenter result padhkar line banata hai. Uske paas koi field nahi, isliye use kabhi bhi badal sakte hain aur kai quiz ke liye istemal kar sakte hain. Teesri zubaan matlab ek aur class.

```text
   Quiz ------- makes -------> Result
   answer(letter)               kind, gained, score, lives, over
                                  ^
                                  | reads
                             «interface»
                              Presenter
                              show(result)
                              ^    ^    ^
                              |    |    |
               EnglishPresenter    |    CodePresenter
                    HinglishPresenter    (the program's)
```

## Code likho

Ek `Quiz` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for an answer hai aur extra space O(k) hai.

Aam galti: Presenter ko score yaad rakhne dena, kyunki usne saare points dekhe hain. Zubaan badalne ke baad kuch points usne dekhe hi nahi.

**Facts return karo, aur words sabse aakhri kinaare par chuno.**
