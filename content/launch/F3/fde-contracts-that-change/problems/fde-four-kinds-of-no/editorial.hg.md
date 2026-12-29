## Samasya

**Kisi bhi jawab ko "error nahi" mein badlo, ya ek error mein jisme code, message aur dobara try karna hai ya nahi, ye ho.**

```text
Input
3
{"status": 404, "body": "{\"error\": {\"code\": \"NO_WAGON\", \"message\": \"No empty wagon at Barkuhi\"}}"}
{"status": 422, "body": "{\"errors\": [{\"field\": \"to\", \"reason\": \"is empty\"}, {\"field\": \"wagons\", \"reason\": \"must be 1 to 58\"}]}"}
{"status": 503, "body": "{\"error\": \"Closed for the night\"}"}

Output
{"again": false, "code": "NO_WAGON", "message": "No empty wagon at Barkuhi"}
{"again": false, "code": "CHECK_FIELDS", "message": "to: is empty; wagons: must be 1 to 58"}
{"again": true, "code": "HTTP_503", "message": "Closed for the night"}
```

Sample 1 ke teen jawab teen roop mein hain aur ek hi roop mein nikalte hain. Dobara try sirf aakhri status par theek hai.

## Samasya samjho

- Ek body do roop mein fit ho to order matter karta hai.
- Status 200 se success saabit nahi hota, aur `"error": null` se failure saabit nahi hota.
- Jab program ki jagah gateway jawab de to HTML page aana aam baat hai.

> **Note:** Kacchi body log mein bhi likho. Clerk ko ek line chahiye, par tumhe asli cheez ki zaroorat padegi.

## Hal tak pahuncho

### Example 1: gateway ka page aur ek purani na

Status 504 aur `<html>`: text JSON nahi hai, isliye koi roop fit nahi, aur 504 achha status nahi. Code `HTTP_504` banta hai, aur `again` true hai. Status 200 aur `{"ok": false}`: roop 4 fit hai. Reason nahi hai, isliye message `no message given` hai.

**Kyun ye example?** Ek sirf apne status se error hai, doosra sirf apni body se.

### Brute force

Chaaron roop try karo, jo fit hon unki list banao, aur pehla lo. Thoda zyada kaam hai, par order saamne saaf dikhta hai.

### Optimal

Ek baar parse karo, aur jo object nahi hai use khaali object maano. Roop ek ek karke dekho aur sirf kaccha code aur message lo. Missing text ant mein ek hi jagah bharo, taaki koi roop ise bhool na sake.

## Code likho

Input padho, `read_error` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b) for a body of b letters hai aur extra space O(b) hai.

Aam galti: `"error" in answer` poochna. Kai achhe jawabon mein ye naam hota hai aur uske neeche null, aur tab har safal booking fail dikhti hai.

**Border par kai roop aa sakte hain, par aage sirf ek jaata hai.**
