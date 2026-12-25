## Samasya

**Quotes wali reminder line print karo.**

```text
Input    Output
Riya 3   Ma'am said: "Riya, bring 3 charts."
```

Riya aur 3 quote wali line ke andar, `Ma'am said: ` ke baad jaate hain.

## Samasya samjho

- `name` opening quote ke turant baad aata hai.
- `k` charts ki ginti hai.
- Full stop closing quote ke andar hai.

> **Note:** `Ma'am` wala apostrophe single quote hai aur double quotes se alag hai.

## Hal tak pahuncho

### Example 1: ek aur reminder

Tara aur 5 ke liye line `Ma'am said: "Tara, bring 5 charts."` hai. Quote Tara se pehle khulta hai aur full stop ke baad band hota hai.

**Kyun ye example?** Isse quotes, comma aur full stop ki sahi jagah dikhti hai.

### Brute force

Quote sign ko uske number code se banakar baaki tukdon se jod sakte ho. Chalta hai, par padhna mushkil hai.

### Optimal

Sentence ko double quotes wale text ki tarah likho. Jo double quote dikhna chahiye uske aage backslash lagao, taaki language use text ka ant na samjhe. Apostrophe jaisa hai waisa likho.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:teacher-reminder-with-quotes-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: backslash chhod dena, jisse Compile Error ya Syntax Error aata hai.

**Backslash quote ko ek aam character bana deta hai.**
