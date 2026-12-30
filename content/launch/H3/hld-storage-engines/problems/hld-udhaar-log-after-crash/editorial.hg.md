## Samasya

**Aise log se bilkul sahi jod wapas laao jiska aakhri record phata ho sakta hai.**

```text
Input             Output
10                50
add 1 ravi 120    0
add 12 meena 50   restart 4
done 12           50
owes meena        0
owes ravi
add 13 meena 30
done 13
crash 8
owes meena
owes ravi
```

Crash ke baad disk par chaar poore records aur `7:done 1` hai. Number 7 characters kehta hai, par 6 hain, isliye use kaat dete hain. Bill `13` ka `done` nahi hai, isliye wo ginti me nahi.

## Samasya samjho

- `done` record hi faisle ka pal hai: wo hai to bill ki saari lines ginti me, nahi to ek bhi nahi.
- Phata record kaafi theek dikh sakta hai, isliye sirf uske words kuch saabit nahi karte.
- Khoye hue bill ki lines log me rehti hain aur koi nuksaan nahi karti.

> **Note:** Memory sirf ek copy hai. Usme jo bhi hai, disk se phir ban sakta hai.

## Hal tak pahuncho

### Example 1: phata record kyun kaatte hain

Disk par bill 5 ka `add` aur `done` hai, phir aadha record. Maan lo hum us aadhe ko sirf chhod dete hain. Shop uske peeche bill 6 likhti hai. Agle start par hum kharab record tak padhte hain aur ruk jaate hain: bill 6 kho gaya, jabki wo poora likha gaya tha.

**Kyun ye example?** Phate record ke saath ek start dono designs me theek dikhta hai. Nuksaan doosre start par hi dikhta hai.

### Brute force

Har sawaal par poore log me poore bills dhoondho. 3000 lines par chal jaata hai, par saalon ke bills wali shop ek customer ke liye sab padhegi.

### Optimal

Totals rakho, aur har khule bill ki ruki hui lines. Ek method record ka text chalata hai: `add` line ko rukata hai, `done` apne bill ki lines totals me daalta hai. Chalti shop append karke phir chalati hai; start har poore record ko chalata hai aur baaki kaat deta hai.

## Code likho

Ek `UdhaarBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, O(records) at a start hai aur extra space O(records) hai.

Aam galti: Record par isliye bharosa karna ki wo padha ja sakta hai. `done 13` ka aadha `done 1` hai, yaani kisi aur bill ko poora karne ka saaf order.

**Pehle likho, sirf commit hua gino, aur length ko batane do ki sach kahan khatam hota hai.**
