## Samasya

**Ek size ke har badlaav ke baad batao kitne actors bina costume ke rehte hain.**

```text
Input   Output
3 2     1
2 1 0   0
1 1 1
3 1 1
1 1 1
```

Pehle badlaav ke baad sizes me 2, 1, 1 actors aur 1, 1, 1 costumes hain, to ek bacha. Phir size 1 par ek actor hai aur teeno fit ho jaate hain.

## Samasya samjho

- Actor ek size upar ja sakta hai, neeche kabhi nahi.
- Badlaav ek size ke dono numbers badalta hai.
- Jawab sabse achha mumkin hai, kisi tay aadat wala nahi.

> **Note:** Left se right greedy aasaan hai, par har badlaav ke baad dobara chalana bahut slow hai.

## Hal tak pahuncho

### Example 1: chaar sizes ki chain

Actors 2, 2, 2, 2 aur costumes 0, 2, 2, 2. Size 1 ke do actors size 2 lete hain. Size 2 wale do size 3 lete hain, aur aise hi aage. Size 4 ke do ke liye kuch nahi: 2 bahar, jabki costume sirf pehle size par nahi tha.

**Kyun ye example?** Sabse left par ek size ki kami sabse right par mehsoos hoti hai.

### Brute force

Har badlaav ke baad greedy dobara. Ye 20000 sizes guna 20000 badlaav hai.

### Optimal

Size s par pehle size s - 1 ke intezaar wale actors ko do, kyunki unka ye aakhri mauka hai. Aage sirf intezaar ki ginti x jaati hai. Leaf clamp(x + p - c, 0, p) aage bhejta hai. Aise clamps judne par clamp hi rehte hain. Block jinhe serve nahi kar paata, aage bheje hue milakar, wo g(0) + max(0, x - t) hai: har extra intezaar wala ya to kheench liya jaata hai ya ek had ke baad hamesha bahar aata hai. To har block ko paanch numbers chahiye, jo O(1) me judte hain.

## Code likho

Input padho, `leftUndressed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-size-bigger-changing-stock-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sirf sizes ka sabse kharab ek hissa dekhna. Alag alag hisse jud jaate hain.

**Greedy agar ek hi number aage le jaata hai, to uske blocks jud sakte hain.**
