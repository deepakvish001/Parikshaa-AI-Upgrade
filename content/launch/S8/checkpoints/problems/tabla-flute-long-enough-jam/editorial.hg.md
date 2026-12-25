## Samasya

**Kam se kam L minute wale common free tukde gino aur unki lambai jodo.**

```text
Input     Output
2 3 10    2 35
0 60
100 130
40 65
70 80
115 200
```

Meera ka pehla slot aur Irfan ka pehla slot minute 40 se 60 tak common hain. Irfan ka doosra slot Meera ke busy gap me padta hai. Meera ke doosre slot aur Irfan ke teesre me 115 se 130 common hai. Dono tukde 10 minute poore karte hain.

## Samasya samjho

- Slot `s e` `e - s` minute ka hota hai.
- Ek insaan ke slots aapas me chhoote nahi, isliye har common tukda theek ek jodi se aata hai.
- Sirf kam se kam `L` minute wale tukde gine aur jode jaate hain.

> **Note:** Jo slots sirf ek minute par milte hain unke common minute zero hain.

## Hal tak pahuncho

### Example 1: ek lamba slot aur do chhote

Meera 0 se 50 tak free hai. Irfan 5 se 12 aur 30 se 34 tak free hai, aur L 5 hai. Pehli jodi ke 7 common minute hain, ye jam hai. Irfan ka slot pehle khatam hota hai, to uska index badhta hai. Agli jodi ke 4 minute hain, chhota hai. Jawab 1 jam aur 7 minute.

**Kyun ye example?** Meera ka slot Irfan ke do slots ke liye kaam aata hai. Dono index badhate to doosra wala kho jaata.

### Brute force

Ek list ke har slot ko doosri list ke har slot se milao. 30000-30000 slots par ye 900 million comparisons hain.

### Optimal

Abhi ke do slots dekho. Common hissa baad wale start se pehle wale end tak hai. Kaafi lamba ho to gino. Jo slot pehle khatam hota hai wo doosre insaan ke aage wale kisi slot se nahi mil sakta, kyunki wo aur baad me shuru hote hain. To use chhodo aur doosra rakho. Har step me ek slot kam hota hai.

## Code likho

Input padho, `jamTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tabla-flute-long-enough-jam-run]]

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: dono index badha dena, ya `>` lagana jisse theek `L` minute wala tukda chhoot jaata hai.

**Do sorted lists ho to jo pehle khatam ho use hata do.**
