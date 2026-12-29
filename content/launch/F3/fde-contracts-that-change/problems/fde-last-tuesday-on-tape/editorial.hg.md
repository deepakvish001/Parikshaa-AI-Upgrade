## Samasya

**Recording se railway ban jaao, aur har wo call dikhao jo Tuesday ko nahi hui thi.**

```text
Input
1
{"tape": [{"request": {"method": "GET", "path": "/free", "query": {"day": "tue"}, "body": null}, "answer": {"status": 200, "body": 5}}, {"request": {"method": "POST", "path": "/book", "query": {}, "body": {"to": "Barkuhi", "wagons": 58}}, "answer": {"status": 201, "body": "R-1"}}], "ignore": ["sent_at"], "calls": [{"method": "POST", "path": "/book", "query": {}, "body": {"sent_at": 9, "wagons": 58, "to": "Barkuhi"}}, {"method": "POST", "path": "/book", "query": {}, "body": {"wagons": 59, "to": "Barkuhi"}}]}

Output
{"answers": [{"body": "R-1", "status": 201}, {"status": 0, "why": "not on the tape"}], "unused": [0]}
```

Sample 1 mein ek call mil jaati hai jabki uski keys alag order mein hain. 59 wagon wali nahi milti, aur entry 0 unused rehti hai.

## Samasya samjho

- "Wahi" values ka niyam hai, text ka nahi: keys ka order aur time stamp hat jaate hain, type nahi.
- Dobara padhna bina nuksaan ka hai, dobara likhna doosri booking hai.
- `unused` wo calls dhoondta hai jo naya program bhool gaya.

> **Note:** Recording ko repository mein daalne se pehle usme se naam, phone number aur keys hata do.

## Hal tak pahuncho

### Example 1: tape par ek POST, aur program jo use do baar bhejta hai

Tape par 58 wagon ka POST hai, jawab 201. Pehli call ko 201 milta hai aur entry 0 baj gayi. Doosri call ka fingerprint wahi hai, par koi entry baaki nahi, aur POST dohraata nahi: status 0. `unused` khaali hai. Yaani sab kuch maanga gaya, aur ek call zyada thi.

**Kyun ye example?** Yahi wo galti hai jisse company ka ek rake ka paisa jaata hai.

### Brute force

Har call par tape par chalo aur ek ek value type ke saath compare karo. Pehla match lo jo baja nahi. Ye sahi hai, par har call poora tape padhti hai.

### Optimal

Fingerprint banao: ignore wali keys har jagah se hatao, phir baaki ko sorted keys ke saath JSON mein likho. Har fingerprint ke neeche positions ki queue rakho. Call apni queue ka pehla leti hai. Jawab text mein rakho aur har call par parse karo, taaki tape ko koi badal na sake.

## Code likho

Ek `Tape` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b) per call for a body of size b hai aur extra space O(e · b) for e entries hai.

Aam galti: Record kiya hua dict khud hi de dena. Test apna hi tape bigaad deta hai, aur calls ke order ke hisaab se fail ya pass hota hai.

**Achha tape write par sakht hota hai aur time stamp par udaar.**
