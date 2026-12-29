Har mahine opticians aur eye camps ke records phir se milaaye jaate hain, aur ek patient ke records ek group bante hain. Pehla version har baar groups ko bas 1, 2, 3, … number de deta tha. April mein patient 17 achaanak koi aur ho gaya, aur chhapi hui patient parchiyan bekaar ho gayi.

**`carry_numbers(old, groups, next_number)` likho** taaki patients ke number bane rahein:

- `old` ek dict hai, record ki key se us patient number tak jo use pichhle mahine mila tha;
- `groups` is mahine ke groups ki list hai; group record keys ki list hai, aur har key ek hi group mein hai. Naye records `old` mein nahi hain, aur `old` ke kuch records ja chuke ho sakte hain;
- `next_number` pehla number hai jo aaj tak kisi ko nahi diya gaya.

Rules:

1. Har purane number ka ek **waaris** hai: wo group jisme is number wale sabse zyada records hain. Ginti same ho to `groups` mein jo group pehle hai. Jis number ke saare records ja chuke hain uska koi waaris nahi; uske saath kuch nahi hota.
2. Jo group ek ya zyada numbers ka waaris hai wo un mein se **sabse chhota** rakhta hai. Baaki numbers us number par **moved** ho gaye.
3. Jo group kisi ka waaris nahi hai use naya number milta hai: `next_number`, phir agle aise group ko ek zyada, `groups` ke kram se.

Ek dict return karo: `numbers`, har group ka number kram se; `moved`, jodiyon `[before, now]` ki list, yaani purana number aur wo number jis par wo gaya; `next_number`, ab pehla khaali number.
