Teen classes likho, har ek pichhli ki child, har ek parent ke lautaaye par banaye. `Pack` likhi hui hai: `cost()` saamaan ka daam, `grams()` uska weight, `label()` `item`.

- `BoxPack extends Pack`, `BoxPack(goods, grams)`: cost 15 zyada, weight 200 zyada, label ke ant mein `+box`.
- `GiftBox extends BoxPack`, `GiftBox(goods, grams, card)`: cost = box cost, plus us box cost ka daswaan hissa (neeche round), plus `card`. Weight 50 zyada, label ke ant mein `+gift`.
- `CourierBox extends GiftBox`, `CourierBox(goods, grams, card, km)`: cost = gift cost plus **poore parcel** ke weight ke har shuru hue 500 grams ke `km`. Weight wahi, label ke ant mein `+post`.
