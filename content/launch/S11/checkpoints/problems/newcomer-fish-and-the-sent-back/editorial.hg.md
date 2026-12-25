## Samasya

**Har sawaal me nikaalo ki mask m ki t nayi machhliyan aane ke baad kitni machhliyan rakhi nahi ja sakti.**

```text
Input   Output
3 2 3   1
2 1 4   3
1 3     1
3 1
1 0
2 2
4 3
```

Tank 0 me 2 ki jagah hai aur 3 machhliyan sirf wahin reh sakti hain, to 1 machhli pehle se zyada hai. Nayi machhliyan sirf un sets ko badalti hain jinme unke saare tanks hon.

## Samasya samjho

- Ye groups se tanks tak ek flow hai, par sirf uski value poochhi gayi hai.
- Hall ke theorem se bachi hui machhliyan tanks ke kisi set ki sabse badi kami ke barabar hain.
- Khaali set ki kami 0 hai, to jawab kabhi negative nahi.

> **Note:** Har sawaal par flow chalana bahut slow hoga.

## Hal tak pahuncho

### Example 1: do tanks, teen tarah ki machhliyan

Jagah 1 aur 1 lo, ek machhli sirf tank 0 ke liye aur ek kisi bhi tank ke liye. Sets: tank 0 me 1 machhli aur jagah 1, dono tanks me 2 machhli aur jagah 2, to kuch wapas nahi jaata. Tank 0 ke liye 1 nayi machhli jodo: tank 0 me ab 2 machhli aur jagah 1, to 1 wapas jaati hai.

**Kyun ye example?** Isse dikhta hai ki sirf nayi machhliyon ke tanks wale sets badalte hain.

### Brute force

Sawaal ke liye tanks ka har set try karo aur andar ki machhliyan jodo. Saare sawaalon par ye billions steps hain.

### Optimal

Tanks ke set `S` ko wo har machhli rakhni hai jiska mask `S` ke andar hai, to kam se kam `need(S) - room(S)` wapas jaati hain, aur Hall ka theorem kehta hai ki sabse badi aisi value kaafi hai. `need(S)` saare `S` ke liye subsets ke sum se nikaalo. Nayi machhliyan `need(S)` me `t` tabhi jodti hain jab `m`, `S` ke andar ho. To jawab `max(best, best_over_supersets(m) + t)` hai, jahan `best` sabki sabse badi kami hai. Supersets se subsets tak doosra pass har `m` ki value ek saath deta hai. Phir har sawaal ek step me.

## Code likho

Input padho, `sentBack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:newcomer-fish-and-the-sent-bac-run]]

Time complexity O(k · 2^k + g + q) hai aur extra space O(2^k) hai.

Aam galti: Sirf set `m` dekhna, ya doosre tanks ki purani kami bhool jaana.

**Hall rakhne wale sawaal ko sets par maximum banata hai, aur SOS saare sets ek saath nikaalta hai.**
