## Samasya

**K gates band kar sakne wale gatekeeper ke khilaf driver ka sabse chhota pakka time nikalo.**

```text
Input   Output
4 5 1   5
1 2 1
2 4 1
1 3 3
3 4 3
2 3 1
```

Sample 1 me gatekeeper shuru me gaon 2 wala gate band karta hai. Driver ko phir bhi bas 3 + 2 minute chahiye.

## Samasya samjho

- Ek visit par band gates jeep ke jaate hi khul jaate hain.
- K gates poori yatra ka total hai.
- `-1` ka matlab hai ki wo driver ko phansa sakta hai.

> **Note:** Gatekeeper gates baad ke liye bacha sakta hai, to kisi gaon par kitne use karne hain ye uski marzi hai.

## Hal tak pahuncho

### Example 1: abhi do sadkein, ya baad me ek

Gaon 1 se gaon 2 tak teen sadkein hain, 1, 1 aur 2 minute ki, gaon 2 se gaon 3 tak 1 aur 50 ki, aur K 2 hai. Gaon 1 par dono chhoti sadkein band karne se 2 + 1 = 3 milta hai. Ek gate bachane par gaon 1 par 1 aur phir gaon 2 par 50, yani 51.

**Kyun ye example?** Gates use karne ka best mauka pehla nahi hai.

### Brute force

Saari values baar-baar dobara nikalo jab tak badalna band na ho. Lambi line par hazaaron sweeps lagte hain.

### Optimal

`value[k][u]` = u se pakka time jab k gates bache hon. Agar wo j gates band kare, to driver (j+1)-wa sabse chhota `w + value[k−j][v]` leta hai. Wo j par sabse bada leta hai. j ≥ 1 ki values neeche ki layers se aati hain, isliye pata hain: milkar wo u ki floor hain. j = 0 me driver usi layer ki best sadak leta hai. To u ki value floor aur aam shortest path step me se badi hai, aur n se Dijkstra ise nikalta hai, naya time `max(floor, d + w)`.

## Code likho

Input padho, `guaranteedTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jeep-driver-against-closing-fo-run]]

Time complexity O(K² · m log m + K · m log m) hai aur extra space O(n · K + m) hai.

Aam galti: wahi K gates har gaon par dobara use karne dena.

**Budget wala dushman state me budget jodta hai, aur chhote budget constants ban jaate hain.**
