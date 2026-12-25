## Samasya

**`m`-vi sabse chhoti key batao jiske XOR log me zyada se zyada `k` falls hon.**

```text
Input   Output
3 0 7   28
4 1 3
```

`4 1 3` me koi fall allowed nahi, to bit 2 on aur bit 1 off honi chahiye, aur aisa saatva number 28 hai.

## Samasya samjho

- `x` se XOR har signal ki wahi bits palatta hai.
- Do entries apni sabse upar wali alag bit se compare hoti hain, jise `x` hilata nahi.
- Barabar signals barabar rehte hain aur kabhi nahi girte.

> **Note:** Keys ek billion hain, par bits sirf 30, aur wo aapas me takraati nahi.

## Hal tak pahuncho

### Example 1: ek pair, ek bit

Signals 6 aur 3 yaani 110 aur 011 hain, aur pehli baar bit 2 par alag hain. Key ki bit 2 off ho to 6, 3 se pehle aata hai aur ye fall hai. On ho to wo 2 aur 7 bante hain, koi fall nahi. Key ki baaki bits kuch nahi badalti.

**Kyun ye example?** Isse dikhta hai ki har pair key ki sirf ek bit ke baare me sawaal poochta hai.

### Brute force

Keys order me try karo aur har ek ke falls gino. Ek billion keys aur 100000 ships par ye namumkin hai.

### Optimal

Har pair ki sabse upar wali alag bit `h` nikaalo. Pehla signal bada ho to `cost[h][0]` me, warna `cost[h][1]` me ek fall jodo. Key ke falls har bit ki ek cost ka sum hain. Saari costs milkar `n - 1` se zyada nahi, to table banao ki neeche ki `h` bits ki kitni choices zyada se zyada `s` falls leti hain. Phir bit 29 se neeche tay karo. Agar yahan 0 wali keys kam se kam `m` hain to 0 lo; warna unhe `m` se ghatao, 1 lo aur uski cost budget se bharo.

## Code likho

Input padho, `mthKey` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mth-harbour-code-key-run]]

Time complexity O(n + 30 · k) hai aur extra space O(30 · k) hai.

Aam galti: har bit ki sasti value alag se le lena, jo un keys ko bhoolta hai jo budget kahin aur kharch karti hain.

**Jab costs bit ke hisaab se alag hon, completions gino aur m-vi tak utro.**
