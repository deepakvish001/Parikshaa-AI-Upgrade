## Samasya

**Har request ko ek ID do aur use log, calls aur reply mein saath le jao.**

```text
Input
2
{"request": {"path": "/book/118", "headers": {"X-Request-Id": "gate-7f3a90"}, "needs": ["patients"]}, "fresh": ["new-00001"], "answers": {}}
{"request": {"path": "/book/119", "headers": {"X-Request-Id": "abc"}, "needs": ["machines", "sms"]}, "fresh": ["new-00002"], "answers": {"machines": 503}}

Output
{"calls": [["patients", "gate-7f3a90"]], "log": [{"event": "in", "id": "gate-7f3a90", "path": "/book/118"}, {"event": "call", "id": "gate-7f3a90", "status": 200, "to": "patients"}, {"event": "out", "id": "gate-7f3a90", "status": 200}], "made": 0, "reply": {"headers": {"X-Request-Id": "gate-7f3a90"}, "status": 200}}
{"calls": [["machines", "new-00002"]], "log": [{"event": "in", "id": "new-00002", "path": "/book/119"}, {"event": "call", "id": "new-00002", "status": 503, "to": "machines"}, {"event": "out", "id": "new-00002", "status": 502}], "made": 1, "reply": {"headers": {"X-Request-Id": "new-00002"}, "status": 502}}
```

Pehle caller ki ID theek hai, isliye wahi rehti hai aur nayi nahi banti. Doosri ID bahut chhoti hai; nayi ID `machines` ko jaati hai, aur failure ke reply mein bhi.

## Samasya samjho

- Header ke naam mein capital letters se fark nahi padta, value mein padta hai.
- Kharab ID badli jaati hai, theek nahi ki jaati.
- `out` line aur reply failure ke baad bhi aate hain.

> **Note:** Agla system bhi yahi karta hai: tumhari bheji ID leta hai, ya khud banata hai. Isliye achhi ID ka niyam sabke liye ek hi jagah likha hona chahiye.

## Hal tak pahuncho

### Example 1: Monday ko seedha aaya hua ek patient

`X-REQUEST-ID` header mein `ward 3` hai. Blank allowed nahi, isliye `new-1` banti hai. Lines kehti hain `new-1` in, `patients` 200, `machines` 500, out 502. `sms` kabhi call nahi hota.

**Kyun ye example?** Ismein ek hi request mein kharab ID bhi hai aur failure bhi.

### Brute force

Case se poori kahaani pehle hi nikal lo: kaunsi calls hongi, kaunsi lines aayengi. Iske liye jawab pehle se chahiye, jo asli desk ke paas nahi hote.

### Optimal

ID ek hi jagah, sabse upar chuno aur phir use mat chhuo. Phir systems par loop chalao, har call ke baad log karo, aur pehle aise status par loop chhodo jo 200 nahi hai. Function ka ant success aur failure dono mein ek hi hai.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h + s) per case hai aur extra space O(1) hai.

Aam galti: ID ko `$` par khatam hone wale pattern se jaanchna. Python mein wo aakhri character ke roop mein line break bhi maan leta hai, aur log mein uske baad wali line kisi ne likhi hi nahi hoti.

**Ek ID, ek baar chuni hui, har jagah likhi hui.**
