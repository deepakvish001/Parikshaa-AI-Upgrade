## Samasya

**Ek flat list ko wapas layers mein kaato aur rows ka batch unme chalao.**

```text
Input                       Output
1                           3.000000
2 3                         7.000000
2 3 1                       2.000000
relu linear
1 0
1 2 0 -1 3 1 0 1 -4 1 1 2
1 1
2 0
0 -1
```

Pehle chhe numbers teen units ke weights hain, agle teen unke biases, aur aakhri teen output unit ke hain, jisme bias nahi hai.

## Samasya samjho

- `sizes` batata hai ki har layer kitne numbers leti hai.
- `has_bias` har layer mein alag ho sakta hai.
- Aakhri layer ka bhi activation hota hai.

> **Note:** Asli model files mein bhi sirf numbers aur ek chhota description hota hai. Galat layout aksar error nahi deta, bas network ajeeb chalta hai.

## Hal tak pahuncho

### Example 1: 2 inputs aur 2 units ki ek layer

List hai 5, 1, 0, 2, bias nahi, linear. Unit 0 ke weights (5, 1) hain aur unit 1 ke (0, 2). Row (1, 10) se 5 + 10 = 15 aur 0 + 20 = 20 milta hai. Ulta bharne par units ke weights (5, 0) aur (1, 2) hote, aur jawab 5 aur 21.

**Kyun ye example?** Layer square hai, isliye dono layout chal jaate hain aur sirf numbers farq batate hain.

### Brute force

Rows, units aur inputs par seedhe loops sahi hain, par wo Python mein ek baar mein ek hi multiplication karte hain.

### Optimal

List mein ek position rakho. Har layer ke liye `inputs * units` numbers ko aisi table mein kaato jisme har unit ki ek row ho, use palat kar `W` banao, aur aage badho. Flag 1 ho to har unit ka ek bias kaato aur phir aage badho. Uske baad ek matrix product poora batch chala deta hai.

## Code likho

Input padho, `run_saved` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n P), where P is the length of flat hai aur extra space O(n s), where s is the largest size hai.

Aam galti: Jo biases hain hi nahi, unke liye bhi position aage badhana. Phir har agli layer khiske hue numbers padhti hai.

**List ko layers ka kuch pata nahi; saara matlab position aur sizes mein hai.**
