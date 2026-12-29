## Samasya

**Jawab ki header lines ko ek dict mein badlo, jismein har header ki ek saaf entry ho.**

```text
Input
1
{"headers": [["X-Request-Id", " pune-71 "], ["Content-Type", "application/json"], ["Vary", "Accept"], ["Vary", "Origin"]]}

Output
{"content-type": "application/json", "vary": "Accept, Origin", "x-request-id": "pune-71"}
```

Request number ke spaces hat jaate hain, aur `Vary` ki do lines ek key ke neeche `Accept, Origin` ban jaati hain.

## Samasya samjho

- Header ke naam ka case kuch nahi kehta, par value ka case maayne rakhta hai.
- Dohraayi hui line galti nahi hai: wo list likhne ka doosra tareeka hai.
- `set-cookie` alag hai, kyunki cookie ki date mein comma hota hai.

> **Note:** Achhi HTTP libraries ye khud kar deti hain. Tumhe ye tab chahiye jab headers log se, saved test se ya gateway ke apne tool se aayein.

## Hal tak pahuncho

### Example 1: Surat se login ka jawab

Lines hain `via: 1.1 surat`, `Set-Cookie: desk=a1`, `Via: 1.1 hq`. Groups hain `via` do values ke saath aur `set-cookie` ek ke saath. Result mein `via` hai `1.1 surat, 1.1 hq` aur `set-cookie` ek list hai jismein `desk=a1` hai.

**Kyun ye example?** Ismein doosre case mein dohraav hai aur ek akeli cookie hai jise phir bhi list rehna hai.

### Brute force

Har line ke liye saari lines mein wahi naam phir dhoondo. 60 headers par ye kaafi tez hai, par niyam do loops ke andar chhup jaata hai.

### Optimal

Ek baar chalo aur har saaf value ko uske chhote naam ke group mein daalo. Doosre kadam mein naam se roop chuno: cookies ke liye list, teen single headers ke liye pehli value, baaki ke liye joda hua text.

## Code likho

Input padho, `tidy_headers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h) hai aur extra space O(h) hai.

Aam galti: Naam ko sirf ant mein chhota karna. Tab do spellings do group hain, aur baad wala pehle ko mita deta hai.

**Naam ko key banane se pehle chhota karo.**
