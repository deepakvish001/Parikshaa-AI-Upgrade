## Samasya

**Push aur pull hone wale accounts ke beech line kheencho, aur us line ko jitne workers aur nodes chahiye utne kiraye par lo.**

```text
Input
2
{"users": 100000, "groups": [[100, 6000, 1800], [2000, 100, 90], [50000, 3, 36]], "opens": 200, "node_ops": 1000, "read_ms": 2, "write_ms": 4, "open_ms": 20, "reach_s": 60, "worker_price": 20, "node_price": 60, "budget": 100}
{"users": 100000, "groups": [[100, 6000, 1800], [2000, 100, 90], [50000, 3, 36]], "opens": 200, "node_ops": 1000, "read_ms": 2, "write_ms": 4, "open_ms": 3, "reach_s": 60, "worker_price": 20, "node_price": 60, "budget": 200}

Output
{"line": 2000, "workers": 2, "nodes": 1}
store:ok open_time:ok reach:ok cost:ok
null
no design
```

2000 followers par line dono taraf bachati hai: chhote accounts har second 100 writes lete hain, bade 300 lookups.

## Samasya samjho

- Push ka daam writes hai, jab notice daala jaata hai. Pull ka daam lookups hai, har baar jab koi app kholta hai.
- Chhote account ke followers kam hain, par ek user aise bahut se accounts follow karta hai. Bade account me ulta hai.
- Dono tarah ka kaam ek hi store me milta hai, isliye dono ek doosre ko dheema karte hain.

> **Note:** `line` ek account ke followers se milayi jaati hai, poore group ke jod se nahi.

## Hal tak pahuncho

### Example 1: ek zile ka account

Maan lo 400000 followers wala account har ghante 9 notices daalta hai, 1000000 log app use karte hain, aur wo har second 500 baar khulta hai. Push se har second 400000 * 9 / 3600 = 1000 writes hote hain. Pull se har second 500 * 0.4 = 200 lookups badhte hain.

**Kyun ye example?** Is account ke liye pull 5 guna sasta hai. 100 followers wale ward member ke liye hisaab ulat jaata hai.

### Brute force

Nodes ki 100, workers ki 501 ginti aur 9 tak kaam ki lines, yaani ek case ke lagbhag 450000 design, har ek fractions ke saath.

### Optimal

Sirf 0 aur har group ke `followers` wali lines groups ko naye dhang se baantti hain. Ek line aur nodes ki ek ginti ke liye `busy` pata hai. Tab ek worker har second `1000 * (1 - busy) / write_ms` push karta hai, aur sabko milkar lagataar aane wale `pushes` aur `reach_s` ke andar sabse bada account sambhalna hai. Ek bhaag, upar round karke, workers deta hai. Phir saari zarooratein jaancho. Budget me aane wali nodes ki har ginti ke liye yahi karo.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(groups · nodes) hai aur extra space O(1) hai.

Aam galti: Pehle store tay karna aur baad me workers. 70% busy par push khaali store se 3 guna se zyada samay leta hai, isliye sabse kam nodes ke saath workers ki sabse mehengi bheed aa sakti hai.

**Jise thode log follow karte hain use push karo, jise sab follow karte hain use pull karo, aur store ka size dono ke liye rakho.**
