## Samasya

**Tree ke paths par garmi judti hai; ek kamre aur uske seedhe padosiyon ki total garmi batao.**

```text
Input     Output
5 6       0
1 1 2 2   15
2 1       15
1 4 3 5   17
2 1
2 2
1 5 5 2
2 2
```

Pehla sawaal kisi bhi garmi se pehle aata hai, to 0. Path 4, 2, 1, 3 ko 5 milne ke baad kamra 1 ko kamre 1, 2 aur 3 dikhte hain.

## Samasya samjho

- Operation 1 ek path ke har kamre ko badalta hai.
- Operation 2 ek kamra aur uske padosi dekhta hai, jo hazaaron ho sakte hain.
- Garmi sirf badhti hai.

> **Note:** Padosi ya to parent hai ya child. Parent ek hota hai, children bahut ho sakte hain.

## Hal tak pahuncho

### Example 1: bahut children wala hub

Kamra 1 lo jiske children 2, 3, 4 hain, aur 2 ka child 5 hai, to chain 1, 2, 5 heavy hai. 3 se 4 ka path 3, 1 aur 4 ko x deta hai. Kamre 3 aur 4 light children hain, to kamra 1 unke liye 2x rakhta hai. 1 par sawaal me uska apna x, rakha hua 2x, aur 2 ki garmi, jo 0 hai, judti hai: kul 3x.

**Kyun ye example?** Isse dikhta hai ki sirf light children ko stored sum chahiye.

### Brute force

Path ko ek-ek kamra badlo aur har sawaal par saare padosi jodo. Lamba path aur bada hub dono ko slow karte hain.

### Optimal

Heavy chains banao, to path kuch chain tukdon me bat jaata hai. Range-add, point-query tree garmi rakhta hai. Chain me sirf uska top light child hota hai. Isliye jis tukde me top shaamil hai wo top ke parent ke light sum me x jodta hai, aur aise tukde lagbhag log n hi hain. Jawab kamra, uska parent aur heavy child ki point values, plus light sum hai.

## Code likho

Input padho, `feltHeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kiln-chambers-warm-path-neighb-run]]

Time complexity O((n + q log n) · log n) hai aur extra space O(n) hai.

Aam galti: path ka aakhri tukda bhoolna, jiska sabse upar wala kamra bhi chain top ho sakta hai.

**Jab node ke bahut padosi hon, to light walon ka total rakho aur ek heavy wale se seedhe poocho.**
