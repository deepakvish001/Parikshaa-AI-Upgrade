## Samasya

**Naye ya badle hue lots dhoondo, jab pichhli raat ke har lot ke sirf 64 characters rakhe ja sakte hain.**

```text
Input
1
{"fields": ["owner", "crop", "bags", "chamber"], "nights": [[{"lot": "K1", "owner": "Harpal", "crop": "potato", "bags": 80, "chamber": 2}, {"lot": "K2", "owner": "Sunita Devi", "crop": "onion", "bags": 35, "chamber": 5}], [{"lot": "K1", "owner": "Harpal", "crop": "potato", "bags": 60, "chamber": 2}, {"lot": "K2", "owner": "Sunita Devi", "crop": "onion", "bags": 35, "chamber": 5}, {"lot": "K3", "owner": "Harpal", "crop": "apple", "bags": 10, "chamber": 2}]]}

Output
[["K1", "K2"], ["K1", "K3"]]
```

Pehli raat dono lots naye hain. Doosri raat bags ki wajah se K1 ka text alag hai, K2 wahi text deta hai, aur K3 ka notebook mein kuch nahi hai.

## Samasya samjho

- Hash sirf "same" ya "alag" batata hai, ye nahi ki kya badla. Yahan itna kaafi hai.
- Hash utna hi achha hai jitna andar jaane wala text: same rows ka ek text, alag rows ke do.

> **Note:** Iske liye Python ka apna `hash()` kabhi mat lo. Texts ke liye wo program ki har nayi run mein alag number deta hai.

## Hal tak pahuncho

### Example 1: K9, chamber 23 mein 1 bag

List `[1, 23]` hai. Agli raat wo `[12, 3]` hai. Bina border jodne par dono `123` hote. JSON list mein wo alag hain, isliye K9 bheja jaata hai.

**Kyun ye example?** Ye dikhata hai ki values ke beech ka border bhi text ka hissa hai.

### Brute force

Poori purani row rakho aur har field milao. Ye sahi hai aur check karne mein kaam aata hai, par poori rows notebook mein nahi samati.

### Optimal

Har row ki values `fields` ke kram mein lo; `row.get` se jo field nahi hai aur `null` ek ho jaate hain. Unhe `json.dumps` se likho, jo border aur quotes lagata hai. Text ka hash nikalo, notebook se milao, aur naya ho to save karo.

## Code likho

Input padho, `lots_to_send` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * f) per night hai aur extra space O(r) hai.

Aam galti: Poori row ka hash nikalna. Print ka time har raat badalta hai, isliye har lot jaata hai aur Joseph sabka paisa dete hain.

**Pehle tay karo ki "same" ka matlab kya hai, use ek roop mein likho, phir hash nikalo.**
