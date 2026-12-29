**`carry_numbers(old, groups, next_number)` likho**: is mahine ke patient groups ko number do, par patients ka purana number bana rahe.

Opticians aur eye camps ke records har mahine phir se milaaye jaate hain, aur ek patient ke records ek group bante hain. Pehla version har baar groups ko bas 1, 2, 3, … number de deta tha. Isse patient 17 achaanak koi aur ho gaya.

- `old`: record ki key se uske pichhle mahine ke patient number ki dict.
- `groups`: is mahine ke groups, har ek record keys ki list. Har key ek hi group mein hai. Naye records `old` mein nahi hain, aur `old` ke kuch records ja chuke ho sakte hain.
- `next_number`: pehla number jo aaj tak kisi ko nahi diya gaya.

Rules:

1. Har purane number ka ek **waaris** hai: wo group jisme is number wale sabse zyada records hain. Ginti barabar ho to `groups` mein jo pehle aata hai. Saare records ja chuke hon to number ka koi waaris nahi, aur uske saath kuch nahi hota.
2. Jo group ek ya zyada numbers ka waaris hai wo **sabse chhota** rakhta hai. Baaki numbers us number par **moved** ho gaye.
3. Jo group kisi ka waaris nahi hai use naya number milta hai: `next_number`, phir agle aise group ko ek zyada, `groups` ke kram se.

**Ek dict return karo**:

- `numbers`: har group ka number, kram se;
- `moved`: jodiyan `[before, now]`, purana number aur wo number jis par wo gaya;
- `next_number`: ab pehla khaali number.
