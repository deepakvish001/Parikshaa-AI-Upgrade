## Samasya

**Har naye order ko waiting orders se price aur jagah ke hisaab se milao, un terms par jo wo laata hai.**

```text
Input                Output
10                   0
sell s1 100 5 stay   0
sell s2 100 4 stay   0
sell s3 102 6 stay   7
buy b1 100 7 stay    100:2 102:6
asks                 0
buy b2 99 3 stay     2
buy b3 100 5 now     99:3
bids                 0
left s2              b1:s1:100:5 b1:s2:100:2 b3:s2:100:2
tape
```

`b1` pehle `s1` aur phir `s2` se trade karta hai, dono 100 par. `b3` ko 2 shares milte hain aur baaki hat jaate hain. Tape par teeno trades kram mein hain.

## Samasya samjho

- Terms se do baar poocha jaata hai: pehle trade se pehle, aur bache hue ke baare mein.
- Price wo order tay karta hai jo wait kar raha tha, isliye naya aane wala apne offer se kam de sakta hai.
- Zyada quantity se queue ki jagah jaati hai; kam se nahi.

> **Note:** Round mein pehle matching method likho; baaki sab usi par tika hai.

## Hal tak pahuncho

### Example 1: ek tarah ke card ka school bazaar

Sellers 30 par 2 aur 32 par 4 cards ke saath wait karte hain. Ek buyer 5 cards ke liye 32 deta hai. Wo 30 par 2 aur 32 par 3 leta hai, aur 32 par ek card bachta hai.

**Kyun ye example?** Ek order do prices se milta hai aur har seller ko uska apna price deta hai.

### Brute force

`buy` likho, `sell` mein copy karo aur har nishaan ulta karo, har terms ke liye ek `if`. Ye pass ho sakta hai, par baad ka har niyam do baar likhna padega, aur bahar ke terms ke liye jagah nahi.

### Optimal

`Side` apne orders ko trade ke kram mein rakhti hai aur apni disha jaanti hai. Book mein aisi do hain. Ek private method accept hone wale orders dhoondhta hai, terms se poochta hai, aage se trade karta hai aur bache hue ko wait karata ya hataata hai. `buy` aur `sell` ek-ek line ke hain. Zyada quantity wala change matlab nikaalna aur phir jodna, isliye jagah ka niyam ek hi baar likha hai.

```text
     «interface»                         «interface»
       Terms <---------- OrderBook --------> Tape
   mayStart, restWaits   buy, sell, left,   trade(...)
     ^   ^   ^   ^       cancel, change,       ^
     |   |   |   |       bids, asks          Paper
     |   |   |  AtLeast       |          (the program's)
     |   | AllNow (program's) | 2
     | NowOnly              Side -------> Order
    Stay                    direction,    id, price, left
                            orders in the    0..*
                            order of trading
```

## Code likho

Ek `OrderBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a call hai aur extra space O(n) hai.

Aam galti: Poochna ki terms kis class ke hain. Teen jaane hue chal jaate hain, aur doosre terms wala pehla order galat sambhala jaata hai.

**Jab do hisse sirf disha mein alag hon, disha ko ek value bana do.**
