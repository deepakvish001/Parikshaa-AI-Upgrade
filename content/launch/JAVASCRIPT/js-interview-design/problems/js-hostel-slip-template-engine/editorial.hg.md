## Samasya

**Nested object se template ke tags kaise bharein, aur galat tags ko chhod dein?**

```text
Input                                            Output
2                                                Slip for RAVI, room 12.
name Ravi                                        Ravi owes
room.no 12
2
Slip for {{ name | upper }}, room {{room.no}}.
{{name}} owes {{fee}}
```

`name` aur `room.no` mil jaate hain, pehla capitals mein. `fee` koi key nahi, isliye wo tag khaali ho jaata hai.

## Samasya samjho

- Sirf sahi bane tags replace hote hain.
- Sirf object ki apni keys ginti hain.

> **Note:** `0` print hona chahiye.

## Hal tak pahuncho

### Example 1: do filters

`city` ki value `agra` ho to `{{ city | pad:6 | upper }}` mein path `city`, phir `agra..`, phir `AGRA..`. `{{ town | or:none }}` ko kuch nahi milta aur wo `none` deta hai.

**Kyun ye example?** isse filters ka order aur khaali case dikhta hai.

### Brute force

Haath se `{{` dhundo, agla `}}` pakdo, aur line dobara banao. Nested braces mein galti aasaan hai.

### Optimal

`g` flag wala regex `\{\{([^{}]*)\}\}` theek tags hi pakadta hai. Callback mein `|` par todo, trim karo, aur kuch karne se pehle path aur har filter check karo; check fail ho to tag hi wapas do. `hasOwnProperty` se path par chalo, number ko string banao, phir filters lagao.

## Code likho

Input padho, `render` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * L) hai aur extra space O(L) hai.

Aam galti: `value || ""` likhna, jisse `0` kho jaata hai, ya `constructor` jaisi inherited keys padhna.

**Validate karo, own keys dekho, aur ek hi pass mein replace karo.**
