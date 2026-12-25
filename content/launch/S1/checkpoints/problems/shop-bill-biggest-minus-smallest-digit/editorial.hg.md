## Samasya

**Number ke sabse bade digit me se sabse chhota digit ghatao.**

```text
Input   Output
58314   7
```

58314 ke digits 5, 8, 3, 1 aur 4 hain. Sabse bada 8 aur sabse chhota 1 hai, to gap 7 hai.

## Samasya samjho

- `n` bill number hai.
- Digits ka kram maayne nahi rakhta, bas kaunse digits aate hain.
- Barabar digits wale number ka gap 0 hai.

> **Note:** Zero bhi ek digit hai, isliye wo sabse chhota ho sakta hai.

## Hal tak pahuncho

### Example 1: toy counter ka bill

Number 9204 lo. Aakhri digit 4 hai, to sabse bada 4 aur chhota 4. Phir 0, to chhota 0 ho jaata hai. Phir 2, kuch nahi badalta. Phir 9, to bada 9 ho jaata hai. Gap 9 hai.

**Kyun ye example?** Sabse chhota digit beech ka zero hai, jo aasani se chhoot jaata hai.

### Brute force

Number ko text me badlo aur characters sort karo. Pehla sabse chhota aur aakhri sabse bada digit hai. Chalta hai, par text ke liye extra jagah lagti hai.

### Optimal

Shuru me `big` 0 aur `small` 9 rakho, taaki koi bhi digit inhe zaroorat ke hisaab se badal de. Jab tak number 0 se bada hai, `% 10` se aakhri digit padho, dono se milao, aur `// 10` se use hata do. Loop ke baad `big - small` print karo.

## Code likho

Input padho, `digitGap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-bill-biggest-minus-smalle-run]]

Time complexity O(d), d is the number of digits hai aur extra space O(1) hai.

Aam galti: `small` ko 0 se shuru karna. 0 se chhota koi digit nahi, to wo wahin atka rehta hai aur jawab sirf sabse bada digit ban jaata hai.

**Sabse chhote ko bahut upar aur sabse bade ko bahut neeche se shuru karo.**
