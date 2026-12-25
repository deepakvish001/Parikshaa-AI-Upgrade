Ek shop saamaan parton mein bhejti hai. Class `Pack` pehle se likhi hai: `cost()` saamaan ka daam, `grams()` uska weight aur `label()` `item` hai.

**Teen classes likho, har ek pichli wali ka child.** Har ek apne parent ke jawab par aage banati hai.

- `BoxPack extends Pack`, `BoxPack(goods, grams)`: cost 15 zyada, weight 200 zyada, label ke ant mein `+box`.
- `GiftBox extends BoxPack`, `GiftBox(goods, grams, card)`: cost box ki cost, plus us box cost ka das-va hissa (neeche round), plus `card`. Weight 50 zyada, label ke ant mein `+gift`.
- `CourierBox extends GiftBox`, `CourierBox(goods, grams, card, km)`: cost gift ki cost plus **poore parcel** ke weight ke har shuru hue 500 grams ke liye `km`. Weight wahi, label ke ant mein `+post`.
