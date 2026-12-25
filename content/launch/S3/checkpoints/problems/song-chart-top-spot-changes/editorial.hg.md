## Samasya

**Gino top jagah kitni baar badli, aur aakhri top gaana batao.**

```text
Input           Output
7               2 5
5 8 8 5 5 8 9
```

5 8 8 5 5 8 9 me teesre play par gaane 8 ke 2 plays hote hain aur wo gaane 5 ko paar karta hai. Paanchve play par gaane 5 ke 3 hain aur wo jagah wapas leta hai. Baad me koi use paar nahi karta, to output 2 5 hai.

## Samasya samjho

- Top gaana sirf strictly badi ginti par badalta hai.
- Pehla gaana badlav me nahi gina jaata.
- Ids badi ho sakti hain, isliye wo map ki keys hain, array positions nahi.

> **Note:** Tie se jagah kabhi nahi hilti, isliye plays ka kram matter karta hai.

## Hal tak pahuncho

### Example 1: ek baar badalne wali lead

4 6 6 4 6 lo. Gaana 4 top par hai. Teesre play par gaane 6 ke 2 plays, top gaane ke 1 se zyada, to 1 badlav. Chauthe play par gaana 4 barabari karta hai aur kuch nahi hota. Paanchve par gaana 6 pehle se top par hai. Jawab 1 6.

**Kyun ye example?** Isme ek tie hai aur leader ka dobara play, dono cases jo nahi gine jaate.

### Brute force

Har play ke baad saare pichhle plays dobara gino aur leader se upar wala gaana dhoondo. n = 80000 par ye karib 3.2 billion steps hain.

### Optimal

Ek play sirf ek gaane ki ginti badalta hai. Baaki gaane pehle top se upar nahi the, aur wo hile nahi. Isliye sirf abhi baja gaana naya top ban sakta hai. Map me uski ginti me 1 jodo, top gaane ki ginti se compare karo, aur strictly badi ho to badlo. Har play par ek update aur ek comparison.

## Code likho

Input padho, `topChanges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:song-chart-top-spot-changes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `>=` lagana, jisse tie par jagah chali jaati hai aur aise badlav gine jaate hain jo hue hi nahi.

**Ek update ke baad sirf wahi check karo jo us update se badal sakta hai.**
