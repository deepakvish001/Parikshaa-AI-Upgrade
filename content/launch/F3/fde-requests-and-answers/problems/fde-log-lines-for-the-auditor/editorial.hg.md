## Samasya

**Request ki aisi copy log karo jisse support kaam kar sake, par koi usse key ya buyer na padh sake.**

```text
Input
1
{"method": "POST", "url": "https://sales.builder.example/enquiries?project=GRN&phone=9820011111", "headers": [["Authorization", "Bearer drawer-7"], ["X-Request-Id", "pune-71"]], "body": "{\"name\": \"Asha\", \"phone\": \"9820011111\", \"unit\": \"A-704\"}"}

Output
{"body": {"name": "***", "phone": "***", "unit": "A-704"}, "headers": [["Authorization", "Bearer ***"], ["X-Request-Id", "pune-71"]], "method": "POST", "url": "https://sales.builder.example/enquiries?project=GRN&phone=***"}
```

Phone number URL mein bhi tha aur body mein bhi, aur key header mein. Teeno chhup gaye, aur flat aur request number reh gaye.

## Samasya samjho

- Chhupi value gaayab value nahi hai: `***` kehta hai "kuch bheja gaya", `null` kehta hai "kuch nahi bheja".
- Field ka poora naam milaya jaata hai, isliye `project_name` padha ja sakta hai.
- Jo body khul nahi sakti wo saaf bhi nahi ho sakti, isliye sirf uska size log hota hai.

> **Note:** Sabse surakshit value wo hai jo log hi na ho. Private naamon ki list ek jagah rakho, aur customer ko padhne do.

## Hal tak pahuncho

### Example 1: ek visit ka remark

Body hai `[{"remark": "9820011111 or 98200", "Token": "x"}]`. List mein ek object hai. `Token` kisi bhi case mein private hai: `***`. Remark mein ek 10 digits ka run hai aur ek 5 ka: `*** or 98200`.

**Kyun ye example?** Ismein list hai, alag case hai, aur do numbers hain jinmein se ek hi kaafi lamba hai.

### Brute force

Body ki har jagah apne stack se jaao aur texts ek ek nishaan karke padho. Recursion nahi chahiye, par code lamba hai aur chalte chalte value ko badalta hai.

### Optimal

Teen hisson ko alag saaf karo. Headers aur URL ke tukdon ka faisla chhote naam se hota hai. Body ke liye ek helper dict, list ya text ki nayi value lautata hai, aur andar ki cheezon ke liye khud ko bulata hai. Private fields ke andar jhaankne se pehle hi unhe chhupa do.

## Code likho

Input padho, `safe_copy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf bahar wale object ke jaane pehchaane fields chhupana. Phir pehla andar wala buyer, ya phone number wala pehla remark, saalon tak log mein rehta hai.

**Jagah se bhi chhupao aur pattern se bhi, kyunki log hamesha sahi field mein nahi likhte.**
