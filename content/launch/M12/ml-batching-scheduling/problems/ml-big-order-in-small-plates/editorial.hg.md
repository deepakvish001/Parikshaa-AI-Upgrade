## Samasya

**Har step ko pehle answers se aur phir prompt ke tukdon se bharo, aur pehle token ke times aur do tokens ke beech ka sabse lamba wait batao.**

```text
Input      Output
2          13 41
2 4 10 1   14
0 3 3      17
5 6 2      0
1 2 1 2
4 5 1
```

Doosre prompt mein 6 tokens hain, par 4 mein se ek jagah pehle answer ko jaati hai, isliye wo 3 aur 3 mein padha jaata hai aur uska pehla token 41 ms par aata hai.

## Samasya samjho

- Answers ko kabhi mana nahi kiya jaata, budget se upar bhi.
- Pehla token prompt ke aakhri tukde ke saath aata hai.
- Step utna hi chalta hai jitna asli kaam hai.

> **Note:** Chhote budget se gaps chhote hote hain par steps zyada, aur har step fixed `a` leta hai. Asli servers isi balance ke liye budget chunte hain.

## Hal tak pahuncho

### Example 1: do requests, budget 3, a = 1, c = 1

Pehli ko 1 token padhna aur 3 likhne hain, doosri ko 5 padhne aur 1 likhna hai. Step 1 mein 1 + 2 padhe: 4 ms. Step 2 mein 1 answer aur prompt ke 2 tokens: 4 ms. Step 3 mein 1 answer aur prompt ka 1 token: 3 ms. Pehle tokens 4 aur 11 par, longest gap 4.

**Kyun ye example?** Isse dikhta hai ki bacha hua budget agle prompt ko kaise jaata hai.

### Brute force

Har step mein har request ko dekho. 20,000 requests aur 600,000 tak steps ke saath ye billions baar dekhna hai.

### Optimal

Prompts sakht order mein padhe jaate hain, isliye ek pointer kaafi hai. Jis request ka prompt step k mein poora hota hai, use aakhri token step k + need − 1 mein milta hai. Endings ko step ke hisaab se gino, to answers ki ginti hamesha pata hai. Answer wali request har step mein hai, isliye jis step mein answer hai wo khud ek gap hai.

## Code likho

Input padho, `small_plates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + steps) hai aur extra space O(n + steps) hai.

Aam galti: Answers ko budget se ghatana bhool jaana. Tab steps usi waqt lambe ho jaate hain jab bahut log wait kar rahe hain.

**Pehle har wait karne wale ko ek token do, phir bache hue se lamba prompt padho.**
