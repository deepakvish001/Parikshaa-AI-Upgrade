## Samasya

**Label ke sirf ends se extra marks kaise hataoge aur har underscore kaise badloge?**

```text
Input         Output
##Room_12..   Room-12
```

`##Room_12..` mein do hash aur do dot ends par hain, isliye hat jaate hain. Underscore beech mein hai aur hyphen ban jaata hai, to `Room-12` milta hai.

## Samasya samjho

- Marks kisi bhi mix mein aa sakte hain, jaise `.#.`.
- Jis mark ke dono taraf letter ho wo label ka hissa hai aur rehta hai.

> **Note:** label poora khaali bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: mixed marks mein lipta label

`.#.C#2_d#.` lo. Left se `.`, phir `#`, phir `.` hatao aur `C` par ruko. Right se `.`, phir `#` hatao aur `d` par ruko. Ab `C#2_d` bacha. Beech ka `#` rehta hai. Ab `_` ko `-` karo to `C#2-d` mila.

**Kyun ye example?** ye dikhata hai ki ends ke marks kisi bhi order mein ek ke baad ek hatte hain, aur beech ka hissa safe rehta hai.

### Brute force

Jab tak end par mark hai, ek mark hatao, phir text ko letter by letter copy karke underscore badlo. Sahi hai par lamba, aur har cut ek nayi string banata hai.

### Optimal

`label.strip("#.")` dono ends se har `#` aur `.` hatata hai, kisi bhi order mein, aur pehle doosre character par ruk jaata hai. Argument mein likha text characters ka set hai, koi word nahi. Phir `replace("_", "-")` saare underscores badal deta hai. Koi bhi call purani string nahi badalti; har ek nayi string deti hai, isliye chain ka result return karte hain.

## Code likho

Input padho, `clean_label` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: marks mitaane ke liye `replace` use karna, jo beech wale bhi mita deta hai.

**Ends ke liye `strip`, har jagah ke liye `replace`.**
