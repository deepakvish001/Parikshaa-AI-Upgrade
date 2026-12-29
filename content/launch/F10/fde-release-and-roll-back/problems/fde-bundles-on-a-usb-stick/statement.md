Find the bad update bundles on a USB stick, then choose which good ones to install, one after the other.

A metro's control room has no internet, so updates arrive on the stick. Once a file was copied only in part, and sixty machines started with half a fare table.

**Write `read_stick(runs, bundles)`.** `runs` is the version the machines run. Each bundle takes them from one exact version to a newer one:

- `name`;
- `manifest`: a **text** in JSON: `{"from": "5.1.0", "to": "5.2.0", "files": [{"path": "app.txt", "bytes": 8, "sha256": "…"}]}`;
- `phone`: the first 12 characters of the SHA-256 (in hex) of the manifest's text as it was packed;
- `files`: what really lies on the stick, each path with its content as text.

All texts count as UTF-8. A bundle is **bad** for the first of these reasons that is true:

1. `"manifest"`: the manifest's text does not fit `phone`. Trust nothing in it, it may not even be JSON.
2. `"path"`: a path in the manifest starts with `/`, or a part of it between the `/` is `..`.
3. `"missing"`: a file of the manifest is not on the stick.
4. `"extra"`: a file on the stick is not in the manifest.
5. `"changed"`: a file's number of bytes or SHA-256 is not what the manifest says.

Install **only good bundles**, each starting at the version the one before has reached:

- reach the newest version possible (`5.10.0` is newer than `5.9.0`);
- among these, use the fewest bundles;
- then take the list of names that comes first in alphabetical order, compared name by name.

**Return `{"bad": {name: reason}, "install": [names in order], "version": the version at the end}`.** If nothing fits, `install` is empty and `version` is `runs`.
