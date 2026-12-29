**Write the classes `Steady`, `Fade` and `Timeline`**, so that a clip can be split in two and every effect on it is split at the same second.

Clips stand one after another without gaps. An effect works on some seconds of **its clip**, counted from `0`: from `begin()` on, and `end()` is no longer in it.

The interface `Effect` is given:

- `begin()`, `end()`, and `levelAt(second)`: its level at that second of the clip, `0` outside its seconds
- `raise(by)`: adds `by` to its level
- `piece(from, to)`: a **new** effect with what it does in the clip's seconds `from` to `to` (`to` not included), counted from `from` as the new `0`. Null when it does nothing there. The old effect does not change.

`Steady(begin, end, level)` has the same level all the time. `Fade(begin, end, level, step)` starts with `level` and grows by `step` each second. A piece has at each second the level that the whole had there.

`Timeline()` starts empty:

- `addClip(name, length)`: a new last clip. False when the name is in use.
- `addEffect(clip, effect)`: puts an effect on a clip. False when there is no such clip or `end()` is past its length. The clip keeps **an effect of its own**: the caller may put the same object on other clips and raise it later, and no clip notices.
- `split(name, at, second)`: the clip keeps its first `at` seconds. The rest becomes the clip `second`, right behind it. False unless the clip exists, `0 < at < length` and the name `second` is free.
- `boost(name, by)`: raises every effect on this clip and on no other. `remove(name)`: takes the clip out with its effects, and the later ones move up. Both return false when there is no such clip.
- `levelAt(second)`: the sum of all levels at this second of the whole timeline, `0` past its end.
- `clips()`: a text `name:from-to` for each clip in order, in seconds of the timeline, `to` not included.
- `effects(name)`: a text `begin-end` for each effect on the clip in the order of adding, also after a split. Empty when there is no such clip.

The program has an effect of its own, `Blink`.

In Python the methods are `level_at`, `raise_` (with an underscore), `add_clip` and `add_effect`, and a missing piece is `None`.
