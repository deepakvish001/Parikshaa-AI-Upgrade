## Samasya

**Har repair job ko tay ginti ke steps wale parts mein kaato, jahan padosi parts kuch steps saajha karte hain.**

```text
Input
1
{"jobs": [{"job": "Open the pump", "steps": ["Switch off", "Close the valve", "Open the cover", "Take out the ring", "Clean the seat", "Oil the seat"]}], "size": 3, "overlap": 1}

Output
[{"from": 1, "job": "Open the pump", "steps": ["Switch off", "Close the valve", "Open the cover"]}, {"from": 3, "job": "Open the pump", "steps": ["Open the cover", "Take out the ring", "Clean the seat"]}, {"from": 5, "job": "Open the pump", "steps": ["Clean the seat", "Oil the seat"]}]
```

Size 3 aur overlap 1 se shuruaat steps 1, 3 aur 5 par hoti hai. Teesra part step 6 tak pahunchta hai, isliye chautha nahi hai.

## Samasya samjho

- `from` se chat keh sakti hai "steps 3 se 5" aur sahi jagah ka link de sakti hai.
- Har job nayi shuruaat hai: ek repair ka step doosre ke andar khatarnak hai.

> **Note:** Overlap ki keemat storage aur search ka time hai. Ek ya do steps aam hain, aadha part bahut zyada hai.

## Hal tak pahuncho

### Example 1: 7 steps ka job, size 4, overlap 2

Shuruaat 2 se aage badhti hai. Parts hain steps 1 se 4, 3 se 6 aur 5 se 7. Teesra chhota hai aur usme aakhri step hai, isliye ruk jaate hain. 7 se shuru karte to akela step 7 milta, jo teesre part mein pehle se hai.

**Kyun ye example?** Chhota ant aur bekaar aakhri part, dono ek chhote job mein dikh jaate hain.

### Brute force

Part ko step by step bharo, aur bhar jaaye to uske aakhri steps naye part mein copy karo. Ye sahi hai, par galti ki jagah zyada hain.

### Optimal

Har job ke liye `start` ko 0, `size - overlap`, aur aise aage chalao. `start` se `start + size` tak ke steps number `start + 1` ke saath jodo. Agar `start + size` lambai tak pahunch gaya, to loop se nikal jao. Har step thode hi parts mein copy hota hai.

## Code likho

Input padho, `cut_jobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * size) for n steps hai aur extra space O(n * size) hai.

Aam galti: Part ke ant ki jagah `start >= len(steps)` dekhna. Sab theek lagta hai jab tak koi job sirf dohraaye hue steps ke part par khatam na ho, aur search wahi steps do baar lautati hai.

**Size minus overlap se aage badho, aur ant andar aate hi ruko.**
