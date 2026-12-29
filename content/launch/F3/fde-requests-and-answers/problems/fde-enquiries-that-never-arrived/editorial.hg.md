## Samasya

**Status aur body se tay karo ki ek enquiry sach mein rakhi gayi ya nahi.**

```text
Input
3
{"status": 200, "body": "{\"success\": true, \"enquiry_id\": 5012}"}
{"status": 200, "body": "{\"success\": false, \"errors\": [{\"code\": 14, \"message\": \"project is closed\"}]}"}
{"status": 503, "body": "Service down"}

Output
{"saved": 5012}
{"problem": "project is closed"}
{"problem": "HTTP 503"}
```

5012 rakhi gayi. Doosra jawab 200 ke andar mana karna chhupata hai, aur teesra enquiry tak pahuncha hi nahi.

## Samasya samjho

- `success` gaayab ho sakta hai, boolean ho sakta hai, ya ek shabd.
- Khaali `errors` list achhi khabar hai, bas ajeeb tareeke se likhi hui.
- `enquiry_id` saboot hai: uske bina enquiry koi dhoond nahi sakta.

> **Note:** Aise sudhaar ke baad ise pichhle hafte ke saved jawabon par chalao. Problems ki wahi list manager ko chahiye.

## Hal tak pahuncho

### Example 1: ek purane office ka jawab

Status 200, body mein `errors` khaali aur `enquiry_id` 31. `success` nahi hai, to koi mana nahi kar raha. Errors nahi hain. Number hai: saved, 31. Number hata do to wahi jawab `no enquiry number` ban jaata hai.

**Kyun ye example?** Ye dikhata hai ki flag ka na hona mana karna nahi hai, par number ka na hona problem hai.

### Brute force

Enquiry ke khilaaf har wajah rank ke saath jama karo aur rank mein pehli batao. Kaam karta hai, par un cheezon ko bhi dekhta hai jinka ab matlab nahi.

### Optimal

Niyam kram se dekho aur pehli problem par return karo. Flag ko chhote text mein badlo, taaki `False` aur `"false"` ek ho jaayein. Gaayab list ko khaali list maano. Number ko `None` se milao.

## Code likho

Input padho, `read_reply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `if data["success"]` likhna. Text `"false"` khaali nahi hai, isliye Python use true maanta hai, aur enquiry phir kho jaati hai.

**200 matlab tumhari baat suni gayi; maani gayi ya nahi, ye sirf body batati hai.**
