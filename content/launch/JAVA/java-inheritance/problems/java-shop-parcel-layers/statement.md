Write three classes, each a child of the one before, each building on what its parent returns. `Pack` is written: `cost()` is the price of the goods, `grams()` their weight, `label()` is `item`.

- `BoxPack extends Pack`, `BoxPack(goods, grams)`: cost 15 more, weight 200 more, label ends with `+box`.
- `GiftBox extends BoxPack`, `GiftBox(goods, grams, card)`: cost is the box cost, plus one tenth of that box cost (rounded down), plus `card`. Weight 50 more, label ends with `+gift`.
- `CourierBox extends GiftBox`, `CourierBox(goods, grams, card, km)`: cost is the gift cost plus `km` for every started 500 grams of the **whole parcel's** weight. Weight unchanged, label ends with `+post`.
