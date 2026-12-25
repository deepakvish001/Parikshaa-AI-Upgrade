## Samasya

**lo se hi tak wo x gino jinme x aur x + k dono ke digit sum m se divide hon.**

```text
Input       Output
1 100 1 4   2
```

k = 1 aur m = 4 me sirf wo tickets chal sakte hain jinke ant me ek 9 ho, aur 100 se neeche ye 39 aur 79 hain.

## Samasya samjho

- x chunte hi gift `x + k` tay ho jaata hai.
- Wo x se lamba, aur hi se bhi lamba ho sakta hai.
- Hum x gin rahe hain, digit sums ke pairs nahi.

> **Note:** x + k zyada se zyada 2·10^18 hai, jo 64 bits me aata hai.

## Hal tak pahuncho

### Example 1: k = 1

x = 58 aur k = 67 lo. Digit sums 13 aur 13 hain. Jodne par 125 aata hai, dono jagah carry hai, yaani do carries. Formula 13 + 13 - 18 = 8 deta hai, aur 1 + 2 + 5 bhi 8 hai.

**Kyun ye example?** Isse dikhta hai ki sirf carries ki ginti chahiye, x + k ke digits nahi.

### Brute force

Har x me k jodo aur digits ka sum nikalo. 10^18 tickets tak ye namumkin hai.

### Optimal

Har carry das units ko ek banata hai, isliye digit sum 9 ghat jaata hai. To x + k ka sum, x ke sum, k ke sum aur carries ki ginti se pata chal jaata hai. Sabse chhote digit se upar chalo. State hai: carry, carries ki ginti, x ka sum modulo m, aur x ka neeche wala hissa bound ke neeche wale hisse se bada hai ya nahi. Naye digit par x ka digit bada ya chhota ho to wahi faisla karta hai, barabar ho to purana jawab rehta hai. n aur k me se lambe wale tak chalao.

## Code likho

Input padho, `luckyPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-gift-ticket-both-lucky-run]]

Time complexity O(19 · 20 · m · 10) hai aur extra space O(20 · m) hai.

Aam galti: bound ki lambai par ruk jaana, jisse lambe k ke upar wale digits chhoot jaate hain.

**Fix number jodna carry wala state hai, aur har carry digit sum me 9 ka kharcha hai.**
