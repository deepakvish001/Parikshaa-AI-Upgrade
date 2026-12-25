A zoo keeps one object for each species. It holds the `sound`, the `meal` in kilos and the methods `feed()` and `speak()`. There are four: `1` lion, `2` peacock, `3` elephant and `4` cub. The cub object is itself built on the lion: it has only its own `meal`, and takes everything else from the lion.

**Write the function `adopt(species, name)`.** It returns a new animal object whose **prototype is `species`**, with exactly two own properties: `name`, and `eaten` set to `0`.

Nothing of the species is copied into the animal. So when the zoo later changes a species' `sound`, every animal built on it shows the new sound. One animal can also get its own `meal`, which changes that animal only.

`feed()` adds the meal to `eaten`. `speak()` returns the name, the sound and the number of the animal's own properties.
