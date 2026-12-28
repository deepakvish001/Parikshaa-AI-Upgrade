## Samasya

**Floors se utarte hue question tak chalo aur mile hue sabse paas wale notes return karo, naape gaye notes ki ginti ke saath.**

```text
Input                       Output
1                           6 4 5
7 1 2 1 2 2 0
0
10
20
30
40
50
60
2 0 3 3 6
6 0 1 1 2 2 3 3 4 4 5 5 6
44
```

Upar wala floor 0, 30 aur 60 wale notes naapta hai. Neeche 20, 40 aur 50 judte hain. Kul 6; 60 wala note dobara milta hai par dobara paisa nahi lagta.

## Samasya samjho

- Upar tum ek note par khade ho; neeche `ef` tak notes rakhte ho.
- Upar naapa gaya note neeche ki list mein phir bhi aa sakta hai, muft mein.
- `ef` list ki lambai hai, `k` sirf jawab ki lambai.

> **Note:** Jawab galat bhi ho sakta hai: jis hisse ka start se koi link nahi, uska note kabhi nahi milta.

## Hal tak pahuncho

### Example 1: ek band gali

Question 10 par hai. Start ke do neighbours 6 aur 7 distance par hain. Paas wale ke aur koi links nahi; door wala distance 1 wale note tak le jaata hai. `ef` 1 ho to door wala turant kat jaata hai. `ef` 2 ho to wo rehta hai, agla khulta hai, aur distance 1 wala note mil jaata hai.

**Kyun ye example?** Isse dikhta hai ki lambi list kya deti hai: sabse achha raasta khatam ho to doosra raasta.

### Brute force

Har baar kholne ke baad poori list sort karo aur usme band note dhoondho. Ye sahi hai, par `ef` bada ho to dheema.

### Optimal

Naape hue distances ki dictionary rakho; uska size hi bill hai. Distance aur id ke pairs compare karo. Neeche ek heap agla kholne wala note deta hai aur doosra `ef` rakhe hue mein sabse kharab. Agla jab usse kharab ho to wo list se kat chuka hai, aur uske baad wale bhi. Naye neighbours ko ek array step mein saath naapo.

## Code likho

Input padho, `hop_search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q · v · (deg · d + log v)) hai aur extra space O(n) hai.

Aam galti: Distances ki yaad ko hi neeche wale floor par dekhe hue notes ki list maan lena. Tab upar mile notes jawab tak nahi pahunchte.

**Do yaadein: kiska paisa diya, aur is floor par kaun mila.**
