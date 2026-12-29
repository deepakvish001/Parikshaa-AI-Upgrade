## Samasya

**Har part ko aisi ID do jo is par tike ki wo kya kehta hai, is par nahi ki wo kahan hai.**

```text
Input
1
{"old": [{"model": "TR-20", "path": ["Seal"], "page": 4, "text": "Pull the ring."}, {"model": "TR-20", "path": ["Oil"], "page": 5, "text": "Fill to the red line."}], "new": [{"model": "TR-20", "path": ["Seal"], "page": 4, "text": "Pull the ring."}, {"model": "TR-20", "path": ["Oil"], "page": 6, "text": "Fill to the red line."}, {"model": "TR-20", "path": ["Test"], "page": 7, "text": "Listen for noise."}]}

Output
{"ids": "ok", "notes": [1, 2, null]}
```

Parts "Pull the ring." aur "Fill to the red line." ka model, path aur text dono editions mein ek hai, isliye unke notes unhe dhoondh lete hain, doosre page par bhi.

## Samasya samjho

- Function sirf ek edition dekhta hai. Isliye wo dhoondh nahi sakta, sirf hisaab laga sakta hai.
- Badle hue words se nayi ID banti hai. Purane note ka tab koi part nahi, aur kisi ko use dekhna hoga.

> **Note:** Python ka apna `hash()` mat lo. Program ki har nayi run mein wo usi text ke liye alag number deta hai, aur notes saalon tak store rehte hain.

## Hal tak pahuncho

### Example 1: ek edition jisme ek section mein "Stop." do baar hai

Pehli copy content ka hash 1 ke saath leti hai, doosri 2 ke saath. Agle edition mein aage ek page judta hai aur ant mein ek aur "Stop.". Pehle do ke paas phir 1 aur 2 hain aur unke notes rehte hain. Teesre ke paas 3 hai aur wo naya hai.

**Kyun ye example?** Manuals mein barabar parts aam hain, kyunki har section wahi warning dohraata hai.

### Brute force

Saare purane parts ko saare naye parts se milao. Jode mil jaate hain, par iske liye dono editions ek saath chahiye, aur store hue note ke paas sirf uski ID hai.

### Optimal

White space saaf karo, model, path aur text ko ek JSON list mein likho, aur gino ki ye content kitni baar aaya. List ka hash ginti ke saath lo aur pehle 30 hex letters rakho. JSON seemaayein bachata hai, isliye `["Seal", "Kit"]` aur `["Seal Kit"]` alag rehte hain.

## Code likho

Input padho, `part_ids` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for n letters hai aur extra space O(p) for p parts hai.

Aam galti: "Surakshit rehne ke liye" page ya jagah ko ID mein daalna. Do barabar parts tab alag ho jaate hain, par har naya edition saare notes kho deta hai.

**ID batati hai ki part kya hai, ye kabhi nahi ki wo aaj kahan hai.**
