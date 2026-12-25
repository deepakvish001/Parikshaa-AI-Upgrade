## Samasya

**Sabse zyada reviews wala din aur wo ginti batao.**

```text
Input   Output
3 2     6 2
1 2 4
5 2
```

Chhe review din 6, 3, 7, 4, 9 aur 6 hain. Sort karne par 3, 4, 6, 6, 7, 9 banta hai, to din 6 par do reviews hain aur baaki har din par ek.

## Samasya samjho

- Har word har gap ke liye ek review deta hai, to kul `n · k` reviews hain.
- Do alag words ek hi din par aa sakte hain.
- Barabari me sabse pehla din print hota hai.

> **Note:** Calendar lamba ho sakta hai, par usme zyada se zyada das lakh din par hi koi review hota hai.

## Hal tak pahuncho

### Example 1: do words jo mil jaate hain

Words din 2 aur 5 ko seekhe gaye, aur gaps 4 aur 1 hain. Pehla word din 6 aur 3 ko lautta hai. Doosra din 9 aur 6 ko. Din 6 par do reviews hain, to jawab 6 aur 2 hai.

**Kyun ye example?** Dono words alag gaps se ek din par milte hain, yahi case matter karta hai.

### Brute force

Har review din ke liye poori list chalo aur barabar din gino. Das lakh reviews me ye hazaar billion comparisons hain.

### Optimal

Jawab wahi din ho sakta hai jis par review ho. Sab ko ek list me daalo aur sort karo. Barabar din ab paas paas khade hain. Ek baar chalo, chalu run ki lambai rakho, aur wo din yaad rakho jiska run ab tak strictly sabse lamba hai. List badhti hui hai, isliye top lambai tak sabse pehle pahunchne wala din hi sabse pehla din hai.

## Code likho

Input padho, `busiestDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:word-app-busiest-review-day-run]]

Time complexity O(n·k·log(n·k)) hai aur extra space O(n·k) hai.

Aam galti: counter se pehli sabse common value lena. Barabari me wo pehle add hua din deta hai, jo sabse pehla ho ye zaroori nahi.

**Jab keys ka range bahut bada ho, to sirf un keys par kaam karo jo sach me aati hain.**
