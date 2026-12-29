## Samasya

**Har second tay karo ki kaunsa text jaaye, taaki callers ko jagah mile, koi jagah bekaar na ho aur koi notice bhoola na jaaye.**

```text
Input
1
{"limit": 4, "kept": 1, "late": 10, "patience": 300, "jobs": [{"at": 0, "id": "N1", "kind": "notice"}, {"at": 0, "id": "N2", "kind": "notice"}, {"at": 0, "id": "N3", "kind": "notice"}, {"at": 5, "id": "C1", "kind": "caller"}]}

Output
[[0, "N1"], [0, "N2"], [0, "N3"], [5, "C1"]]
```

Teen notices minute ki ek jagah chhodte hain, aur second 5 wale caller ko wo turant milti hai.

## Samasya samjho

- Rakhi hui jagah **abhi khaali** jagah mein se gini jaati hai; callers bhi unhe use karte hain.
- Jis notice ka patience khatam hua wo caller ki tarah dekha jaata hai, rakhi hui jagah ke saath.
- Aage ki line ka kram usme lagne ka time hai, add hone ka time nahi.

> **Note:** `kept` log se chuno: sabse busy minute mein kitne callers ne phone kiya? Baaki teen number settings reh sakte hain.

## Hal tak pahuncho

### Example 1: limit 3, kept 1, late 10, paanch notices, koi phone nahi karta

Second 0 par do notices jaate hain, aur ek jagah rakhi jaati hai. Second 50 par wo wapas milti hai, aur teesra jaata hai. 60 par do aur jaate hain. `late` ke bina hamesha minute mein do hi jaate.

**Kyun ye example?** Isse dikhta hai ki reserve ki keemat kya hai, aur minute ka ant use kaise lautata hai.

### Brute force

Har second saare ruke hue jobs ko phir se sort karo. Rules seedhe dikhte hain, par hazaaron notices ke saath har second mehenga ho jaata hai.

### Optimal

Callers aur notices ko do queues mein rakho, har ek ke saath wo second jab wo aage ki line mein lagta hai. Dono queues kram mein hain, isliye sirf pehle jobs milane hain. Jo pehle laga aur aage ki line mein hai, use lo; warna poocho ki pehle notice ko rakhi hui jagah se zyada khaali milti hai ya nahi. Dono na ja sakein to ruko.

## Code likho

Ek `Line` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per second and per text hai aur extra space O(jobs) hai.

Aam galti: Notices ko `limit - kept` ka quota dena. Do callers ke baad bhi notices apna quota use karte hain, aur agle caller ko kuch nahi milta.

**Achhi line ke teen hisse hain: pehle kaun, khaali kya rahe, aur koi kitna ruk sakta hai.**
