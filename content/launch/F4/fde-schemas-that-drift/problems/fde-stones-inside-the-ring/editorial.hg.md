## Samasya

**Nested records ko ek main table aur har list ke liye ek child table banao, aisi keys ke saath jo unhe jodti hain.**

```text
Input
1
{"name": "rings", "records": [{"id": "R-1", "box": {"length": 5}, "stones": [{"kind": "ruby"}, {"kind": "opal"}]}, {"id": "R-2", "stones": [{"kind": "pearl"}]}]}

Output
{"rings": [{"_id": "R-1", "_parent": null, "box.length": 5, "id": "R-1"}, {"_id": "R-2", "_parent": null, "box.length": null, "id": "R-2"}], "rings.stones": [{"_id": "R-1/1", "_parent": "R-1", "kind": "ruby"}, {"_id": "R-1/2", "_parent": "R-1", "kind": "opal"}, {"_id": "R-2/1", "_parent": "R-2", "kind": "pearl"}]}
```

Do rings do hi rows rehti hain, aur stones apne alag table mein jaate hain. `R-1/2` `R-1` ka doosra stone hai, aur uska `_parent` ring tak wapas le jaata hai. Box list nahi hai, isliye uski length ring ka column hai.

## Samasya samjho

- Object sirf columns ka ek group hai; list apna alag table hai.
- `_parent` hamesha theek upar wali row ka naam leta hai, sabse upar ki ring ka nahi.
- Shape jagah ki hoti hai, kisi ek record ki nahi.

> **Note:** Asli kaam mein table wali jagahon ki list mapping ke saath save hoti hai. Tab jis din har ring mein ek hi stone ho, us din table gaayab nahi hota.

## Hal tak pahuncho

### Example 1: ek moti wali nath aur do moti wali nath

`N-1` mein `pearls` object hai, `N-2` mein do ki list. Pehla chakkar `naths.pearls` ko list wali jagah likhta hai. Doosra `N-1` likhta hai, phir `N-1/1`, phir `N-2`, `N-2/1` aur `N-2/2`. Dono tables mein do aur teen rows hain.

**Kyun ye example?** Faisla karne wala record doosra hai, aur asli zindagi mein bhi aisa hi milta hai.

### Brute force

Saare records ko table ki tarah rakho aur ek ek column lo. Kisi cell mein list ho to column ko naya table banao; object ho to columns mein todo. Har kadam poora table phir se dekhta hai.

### Optimal

Ek baar sab par chalo aur har wo jagah likho jahan kabhi list hai. Phir dobara chalo: seedhi values row mein, objects usi row mein lambe naam ke saath, aur list wali jagah har item ke liye keys ke saath nayi row. Ant mein table ki har row ko ek jaise columns do.

## Code likho

Input padho, `to_tables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(values + rows · columns) per case hai aur extra space O(rows · columns) hai.

Aam galti: Likhte likhte faisla karna. Pehli rings seedhi lagti hain, unke stones columns ban jaate hain, aur dasvi ring se wahi cheez doosri jagah jaane lagti hai.

**Pehle poore batch se shape samjho, uske baad hi rows likho.**
